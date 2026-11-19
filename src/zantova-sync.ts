/**
 * ==============================================================================
 * ZANTOVA REAL-TIME CROSS-DEVICE SYNC ENGINE (TYPESCRIPT)
 * ==============================================================================
 * Sinkronisasi instan multi-perangkat antara Smartphone Audiens & Laptop Presenter.
 * 
 * Lapisan Komunikasi (Multi-Transport Fallback):
 * 1. Cloud MQTT over Secure WebSocket (WSS): Bekerja lintas jaringan (Wi-Fi / 4G / 5G).
 *    - Broker Utama : broker.emqx.io:8084 (Secure WSS)
 *    - Broker Cadangan : broker.hivemq.com:8884 (Secure WSS)
 * 2. Local WebSocket (Bekerja otomatis jika server lokal dijalankan).
 * 3. BroadcastChannel (Real-time 0ms antar tab pada browser laptop yang sama).
 * 4. LocalStorage Event (Fallback browser lokal).
 * ==============================================================================
 */

export interface MqttBrokerConfig {
    host: string;
    port: number;
    path: string;
    useSSL: boolean;
    name: string;
}

export interface SyncStatusPayload {
    status: 'connected' | 'connecting' | 'offline';
    connected: boolean;
    broker: string;
    room: string;
    transport: 'cloud' | 'tab' | 'storage';
}

export interface SyncMessagePacket {
    _msgId?: string;
    _senderId?: string;
    _roomId?: string;
    _timestamp?: number;
    type?: string;
    [key: string]: any;
}

export interface ZantovaSyncOptions {
    onMessage?: (data: SyncMessagePacket, transport?: string) => void;
    onStatusChange?: (status: SyncStatusPayload) => void;
    onStatus?: (status: SyncStatusPayload) => void;
}

(function (windowObj: Window & typeof globalThis): void {
    "use strict";

    // Unik ID untuk instance browser ini agar tidak memproses echo sendiri
    const CLIENT_ID: string = "zantova_client_" + Math.random().toString(36).substring(2, 10);
    const SEEN_MSG_IDS: Set<string> = new Set<string>();

    // Dapatkan Room ID dari URL param (?room=xyz) atau LocalStorage atau Default
    function getActiveRoomId(): string {
        try {
            const urlParams = new URLSearchParams(windowObj.location.search);
            const queryRoom = urlParams.get("room");
            if (queryRoom && queryRoom.trim()) {
                return queryRoom.trim();
            }
            const stored = localStorage.getItem("zantova_sync_room_id");
            if (stored && stored.trim()) {
                return stored.trim();
            }
        } catch (e) {
            // Abaikan kesalahan akses penyimpanan
        }
        return "zantova_deck_2026";
    }

    const ROOM_ID: string = getActiveRoomId();
    const MQTT_TOPIC: string = "zantova/v1/deck/" + ROOM_ID;

    // Brokers list
    const BROKER_SERVERS: MqttBrokerConfig[] = [
        { host: "broker.emqx.io", port: 8084, path: "/mqtt", useSSL: true, name: "EMQX Cloud" },
        { host: "broker.hivemq.com", port: 8884, path: "/mqtt", useSSL: true, name: "HiveMQ Cloud" }
    ];

    let currentBrokerIndex: number = 0;
    let mqttClient: any = null;
    let isConnected: boolean = false;
    let isConnecting: boolean = false;
    let reconnectTimer: any = null;
    const messageListeners: Array<(packet: SyncMessagePacket, transport: string) => void> = [];
    const statusListeners: Array<(payload: SyncStatusPayload) => void> = [];

    // Local BroadcastChannel instance
    let localChannel: BroadcastChannel | null = null;
    try {
        if (typeof BroadcastChannel !== "undefined") {
            localChannel = new BroadcastChannel("zantova_audience_cam");
            localChannel.onmessage = function (event: MessageEvent): void {
                if (event.data) {
                    dispatchIncoming(event.data, "tab");
                }
            };
        }
    } catch (e) {
        console.warn("[ZantovaSync] BroadcastChannel init error:", e);
    }

    // LocalStorage fallback listener
    if (typeof windowObj.addEventListener === "function") {
        windowObj.addEventListener("storage", function (e: StorageEvent): void {
            if (e.key === "zantova_sync_storage_packet" && e.newValue) {
                try {
                    const data: SyncMessagePacket = JSON.parse(e.newValue);
                    dispatchIncoming(data, "storage");
                } catch (err) {
                    // Abaikan kesalahan parsing JSON
                }
            }
        });
    }

    /**
     * Dispatch incoming message ke semua listeners
     */
    function dispatchIncoming(packet: SyncMessagePacket, transport: string): void {
        if (!packet || typeof packet !== "object") return;

        // Cegah loopback / echo pengirim sendiri
        if (packet._senderId === CLIENT_ID) return;

        // Deduplikasi paket
        if (packet._msgId) {
            if (SEEN_MSG_IDS.has(packet._msgId)) return;
            SEEN_MSG_IDS.add(packet._msgId);
            // Batasi ukuran set
            if (SEEN_MSG_IDS.size > 200) {
                const first = SEEN_MSG_IDS.values().next().value;
                if (first) SEEN_MSG_IDS.delete(first);
            }
        }

        // Jalankan seluruh listener
        messageListeners.forEach(function (listener): void {
            try {
                listener(packet, transport);
            } catch (err) {
                console.error("[ZantovaSync] Error in message listener:", err);
            }
        });
    }

    /**
     * Update status koneksi
     */
    function notifyStatus(status: 'connected' | 'connecting' | 'offline', details?: { broker?: string; transport?: 'cloud' | 'tab' | 'storage' }): void {
        const payload: SyncStatusPayload = {
            status: status,
            connected: status === "connected",
            broker: details && details.broker ? details.broker : (BROKER_SERVERS[currentBrokerIndex] ? BROKER_SERVERS[currentBrokerIndex].name : "Cloud"),
            room: ROOM_ID,
            transport: details && details.transport ? details.transport : "cloud"
        };

        statusListeners.forEach(function (cb): void {
            try {
                cb(payload);
            } catch (e) {
                // Abaikan kesalahan callback
            }
        });

        // Update default status elements jika ada di halaman
        updateDomStatusBadges(payload);
    }

    function updateDomStatusBadges(info: SyncStatusPayload): void {
        const badges: NodeListOf<HTMLElement> = document.querySelectorAll(".zantova-sync-badge, #syncStatusBadge, .sync-status-badge");
        badges.forEach(function (badge: HTMLElement): void {
            if (info.status === "connected") {
                badge.innerHTML = `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#10B981;margin-right:6px;box-shadow:0 0 8px #10B981;"></span>Terhubung ke Presentasi (${info.broker})`;
                badge.style.borderColor = "rgba(16, 185, 129, 0.4)";
                badge.style.color = "#10B981";
            } else if (info.status === "connecting") {
                badge.innerHTML = `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#F59E0B;margin-right:6px;"></span>Menghubungkan Jaringan...`;
                badge.style.borderColor = "rgba(245, 158, 11, 0.4)";
                badge.style.color = "#F59E0B";
            } else {
                badge.innerHTML = `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#EF4444;margin-right:6px;"></span>Mode Offline / Antar-Tab`;
                badge.style.borderColor = "rgba(239, 68, 68, 0.4)";
                badge.style.color = "#EF4444";
            }
        });

        // Topbar badge di index.html
        const pptDot: HTMLElement | null = document.querySelector("#pptSyncPill .sync-dot");
        const pptText: HTMLElement | null = document.getElementById("pptSyncText");
        const pptPill: HTMLElement | null = document.getElementById("pptSyncPill");
        if (pptDot && pptText) {
            if (info.status === "connected") {
                pptDot.style.background = "#10B981";
                pptDot.style.boxShadow = "0 0 10px #10B981";
                pptText.textContent = "Online";
                if (pptPill) pptPill.title = "Live Cloud Sync: " + info.room + " (" + info.broker + ")";
            } else if (info.status === "connecting") {
                pptDot.style.background = "#F59E0B";
                pptDot.style.boxShadow = "none";
                pptText.textContent = "Connecting";
            } else {
                pptDot.style.background = "#94A3B8";
                pptDot.style.boxShadow = "none";
                pptText.textContent = "Lokal";
            }
        }
    }

    /**
     * Inisialisasi Koneksi MQTT Paho over WSS
     */
    function connectMqtt(): void {
        if (isConnected || isConnecting) return;
        const paho = (windowObj as any).Paho;
        if (typeof paho === "undefined" || !paho.MQTT) {
            console.warn("[ZantovaSync] Paho MQTT library belum dimuat, menggunakan mode tab lokal.");
            notifyStatus("offline", { transport: "tab" });
            return;
        }

        const broker: MqttBrokerConfig = BROKER_SERVERS[currentBrokerIndex];
        isConnecting = true;
        notifyStatus("connecting", { broker: broker.name });

        const mqttClientId: string = CLIENT_ID + "_" + Math.random().toString(16).substring(2, 6);

        try {
            mqttClient = new paho.MQTT.Client(broker.host, broker.port, broker.path, mqttClientId);

            mqttClient.onConnectionLost = function (responseObject: any): void {
                isConnected = false;
                isConnecting = false;
                console.warn("[ZantovaSync] MQTT disconnected:", responseObject.errorMessage);
                notifyStatus("offline", { broker: broker.name });

                // Switch ke broker berikutnya dan coba lagi dalam 3 detik
                currentBrokerIndex = (currentBrokerIndex + 1) % BROKER_SERVERS.length;
                clearTimeout(reconnectTimer);
                reconnectTimer = setTimeout(connectMqtt, 3000);
            };

            mqttClient.onMessageArrived = function (message: any): void {
                try {
                    const parsed: SyncMessagePacket = JSON.parse(message.payloadString);
                    dispatchIncoming(parsed, "cloud");
                } catch (e) {
                    console.error("[ZantovaSync] Parse incoming MQTT message error:", e);
                }
            };

            mqttClient.connect({
                useSSL: broker.useSSL,
                timeout: 8,
                cleanSession: true,
                keepAliveInterval: 30,
                onSuccess: function (): void {
                    isConnected = true;
                    isConnecting = false;
                    console.log(`%c[ZantovaSync] ✅ Connected to ${broker.name} (${broker.host}) on room [${ROOM_ID}]`, "color: #10B981; font-weight: bold;");
                    notifyStatus("connected", { broker: broker.name, transport: "cloud" });

                    mqttClient.subscribe(MQTT_TOPIC, {
                        qos: 0,
                        onSuccess: function (): void {
                            console.log("[ZantovaSync] Subscribed to topic:", MQTT_TOPIC);
                        },
                        onFailure: function (err: any): void {
                            console.warn("[ZantovaSync] Subscribe failed:", err);
                        }
                    });
                },
                onFailure: function (err: any): void {
                    isConnected = false;
                    isConnecting = false;
                    console.warn(`[ZantovaSync] Connection failed to ${broker.name}:`, err);
                    notifyStatus("offline", { broker: broker.name });

                    // Coba broker cadangan
                    currentBrokerIndex = (currentBrokerIndex + 1) % BROKER_SERVERS.length;
                    clearTimeout(reconnectTimer);
                    reconnectTimer = setTimeout(connectMqtt, 3000);
                }
            });
        } catch (err) {
            isConnected = false;
            isConnecting = false;
            console.error("[ZantovaSync] Init MQTT error:", err);
            notifyStatus("offline");
            clearTimeout(reconnectTimer);
            reconnectTimer = setTimeout(connectMqtt, 4000);
        }
    }

    /**
     * Kirim data ke seluruh perangkat (Laptop & HP)
     */
    function sendMessage(payload: Record<string, any>): SyncMessagePacket | undefined {
        if (!payload || typeof payload !== "object") return undefined;

        const packet: SyncMessagePacket = Object.assign({}, payload, {
            _msgId: "msg_" + Date.now() + "_" + Math.random().toString(36).substring(2, 8),
            _senderId: CLIENT_ID,
            _roomId: ROOM_ID,
            _timestamp: Date.now()
        });

        // Tandai sudah pernah dilihat oleh pengirim
        SEEN_MSG_IDS.add(packet._msgId!);

        // 1. Kirim via Cloud MQTT
        if (isConnected && mqttClient) {
            try {
                const paho = (windowObj as any).Paho;
                const mqttMsg = new paho.MQTT.Message(JSON.stringify(packet));
                mqttMsg.destinationName = MQTT_TOPIC;
                mqttMsg.qos = 0;
                mqttClient.send(mqttMsg);
            } catch (err) {
                console.warn("[ZantovaSync] MQTT send error:", err);
            }
        }

        // 2. Kirim via BroadcastChannel lokal
        if (localChannel) {
            try {
                localChannel.postMessage(packet);
            } catch (err) {
                // Abaikan kesalahan kirim BroadcastChannel
            }
        }

        // 3. Kirim via LocalStorage
        try {
            localStorage.setItem("zantova_sync_storage_packet", JSON.stringify(packet));
        } catch (err) {
            // Abaikan kesalahan kuota LocalStorage
        }

        return packet;
    }

    /**
     * Kompresi Foto Kamera Smartphone ke JPEG Ringkas (~30-45 KB)
     * Sangat krusial agar foto terkirim instan < 0.5 detik via WSS di jaringan seluler 4G/Wi-Fi.
     */
    function compressPhoto(source: HTMLVideoElement | HTMLImageElement | string, maxDimension: number = 480, quality: number = 0.72): Promise<string> {
        return new Promise<string>((resolve, reject): void => {
            function processImage(img: HTMLVideoElement | HTMLImageElement): void {
                try {
                    const canvas: HTMLCanvasElement = document.createElement("canvas");
                    const width: number = (img as HTMLVideoElement).videoWidth || (img as HTMLImageElement).naturalWidth || img.width;
                    const height: number = (img as HTMLVideoElement).videoHeight || (img as HTMLImageElement).naturalHeight || img.height;

                    if (!width || !height) {
                        return reject(new Error("Dimensi gambar tidak valid"));
                    }

                    // Crop square di tengah
                    const size: number = Math.min(width, height);
                    const sx: number = (width - size) / 2;
                    const sy: number = (height - size) / 2;

                    const targetSize: number = Math.min(size, maxDimension);
                    canvas.width = targetSize;
                    canvas.height = targetSize;

                    const ctx: CanvasRenderingContext2D | null = canvas.getContext("2d");
                    if (!ctx) {
                        return reject(new Error("Gagal menginisialisasi Canvas Context 2D"));
                    }

                    // Jika sumber adalah video kamera selfie, flip horizontal agar cermin
                    if (img instanceof HTMLVideoElement) {
                        ctx.translate(targetSize, 0);
                        ctx.scale(-1, 1);
                    }

                    ctx.drawImage(img, sx, sy, size, size, 0, 0, targetSize, targetSize);
                    const compressedDataUrl: string = canvas.toDataURL("image/jpeg", quality);
                    resolve(compressedDataUrl);
                } catch (e) {
                    reject(e);
                }
            }

            if (source instanceof HTMLVideoElement) {
                processImage(source);
            } else if (typeof source === "string") {
                const img: HTMLImageElement = new Image();
                img.onload = () => processImage(img);
                img.onerror = reject;
                img.src = source;
            } else if (source instanceof HTMLImageElement) {
                processImage(source);
            } else {
                reject(new Error("Tipe sumber gambar tidak didukung"));
            }
        });
    }

    /**
     * Helper URL QR Code
     * Mengembalikan URL audiens dengan IP yang bisa dijangkau oleh HP di jaringan Wi-Fi
     */
    function getAudienceUrl(pageName: string = "audience-cam.html"): string {
        const storedHost: string | null = localStorage.getItem("zantova_custom_qr_host");
        let targetHost: string | null = storedHost;

        if (!targetHost || !targetHost.trim()) {
            const locHost: string = windowObj.location.host;
            // Jika localhost / 127.0.0.1, gunakan IP Wi-Fi terdeteksi / tersimpan jika ada
            if (windowObj.location.hostname === "localhost" || windowObj.location.hostname === "127.0.0.1") {
                const savedIp = localStorage.getItem("zantova_lan_ip") || "10.163.6.64:5501";
                targetHost = savedIp;
            } else {
                targetHost = locHost;
            }
        }

        const protocol: string = windowObj.location.protocol.startsWith("https") ? "https:" : "http:";
        let url: string = `${protocol}//${targetHost}/${pageName}`;

        // Tambahkan room param
        url += (url.includes("?") ? "&" : "?") + "room=" + encodeURIComponent(ROOM_ID);
        return url;
    }

    // Public API Object
    const syncApi = {
        init: function (options?: ZantovaSyncOptions): any {
            options = options || {};
            if (typeof options.onMessage === "function") {
                messageListeners.push(options.onMessage);
            }
            if (typeof options.onStatusChange === "function") {
                statusListeners.push(options.onStatusChange);
            } else if (typeof options.onStatus === "function") {
                statusListeners.push(options.onStatus);
            }

            // Mulai koneksi MQTT
            if (document.readyState === "loading") {
                document.addEventListener("DOMContentLoaded", connectMqtt);
            } else {
                connectMqtt();
            }

            return this;
        },
        send: sendMessage,
        onMessage: function (fn: (packet: SyncMessagePacket, transport: string) => void): void {
            if (typeof fn === "function") messageListeners.push(fn);
        },
        onStatusChange: function (fn: (status: SyncStatusPayload) => void): void {
            if (typeof fn === "function") statusListeners.push(fn);
        },
        compressPhoto: compressPhoto,
        getAudienceUrl: getAudienceUrl,
        getRoomId: function (): string {
            return ROOM_ID;
        },
        getClientId: function (): string {
            return CLIENT_ID;
        },
        getStatus: function (): { connected: boolean; room: string; broker: string } {
            return {
                connected: isConnected,
                room: ROOM_ID,
                broker: BROKER_SERVERS[currentBrokerIndex] ? BROKER_SERVERS[currentBrokerIndex].name : "None"
            };
        }
    };

    (windowObj as any).ZantofaSync = (windowObj as any).ZantovaSync = syncApi;

})(typeof window !== "undefined" ? window : (globalThis as any));

export {};
