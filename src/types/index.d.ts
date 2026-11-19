/**
 * Global TypeScript declarations for ZANTOVA Presentation Deck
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

export interface ZantovaSyncClient {
    init: (options?: {
        onMessage?: (data: SyncMessagePacket, transport?: string) => void;
        onStatusChange?: (status: SyncStatusPayload) => void;
        onStatus?: (status: SyncStatusPayload) => void;
    }) => ZantovaSyncClient;
    send: (payload: Record<string, any>) => SyncMessagePacket | undefined;
    onMessage: (fn: (packet: SyncMessagePacket, transport?: string) => void) => void;
    onStatusChange: (fn: (status: SyncStatusPayload) => void) => void;
    compressPhoto: (source: HTMLVideoElement | HTMLImageElement | string, maxDimension?: number, quality?: number) => Promise<string>;
    getAudienceUrl: (pageName?: string) => string;
    getRoomId: () => string;
    getClientId: () => string;
    getStatus: () => {
        connected: boolean;
        room: string;
        broker: string;
    };
}

declare global {
    interface Window {
        Paho?: {
            MQTT: {
                Client: new (host: string, port: number, path: string, clientId: string) => any;
                Message: new (payload: string) => any;
            };
        };
        webkitAudioContext?: typeof AudioContext;
        ZantovaSync?: ZantovaSyncClient;
        ZantofaSync?: ZantovaSyncClient;
        
        // Window-bound presenter methods
        playSound?: any;
        showToast?: any;
        copyHex?: any;
        jumpToSlide?: any;
        switchBmcView?: any;
        switchMarketView?: any;
        applyMarketScenario?: any;
        filterModuleGroup?: any;
        calculateCustomPackagePrice?: any;
        highlightChatFeature?: any;
        broadcastPresenterState?: any;
        hidePresenterFxDock?: any;
        showPresenterFxDock?: any;
        togglePresenterFxDock?: any;
        executeMasterResetAllDeck?: any;
        removeAudiencePhoto?: any;
        receiveGiftHeartTap?: any;
        filterQa?: any;
        refreshAllAudienceQrs?: any;
    }
}

export {};
