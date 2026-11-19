/**
 * =========================================================================
 *  EVERLASTING WEDDING - CORE JAVASCRIPT LOGIC
 *  Commercial Template Engine (Marketplace & Client Ready)
 * =========================================================================
 */

(function () {
    "use strict";

    // ---------------------------------------------------------------------
    // 0. AMBIL KONFIGURASI DARI config.js (DENGAN FALLBACK AMAN)
    // ---------------------------------------------------------------------
    const cfg = window.WEDDING_CONFIG || {
        branding: {
            brandName: "Everlasting Wedding",
            logoTitle: "Everlasting",
            logoSub: "WEDDING ORGANIZER",
            copyrightText: "© 2026 Everlasting Wedding Organizer. All Rights Reserved."
        },
        contact: {
            discordUrl: "https://discord.gg/zantofa",
            discordUsername: "zantofa",
            discordDisplay: "discord.gg/zantofa (@zantofa)",
            email: "hello@everlastingwedding.id",
            address: "Jl. Senopati No. 45, Kebayoran Baru, Jakarta Selatan",
            operatingHours: "Senin - Minggu: 09.00 - 21.00 WIB"
        },
        packages: [],
        calculatorAddons: [],
        themes: [],
        gallery: []
    };

    // Format Rupiah Helper
    function formatRupiah(num) {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0
        }).format(num).replace("IDR", "Rp");
    }

    // ---------------------------------------------------------------------
    // 1. SINKRONISASI BRANDING & KONTAK SECARA OTOMATIS
    // ---------------------------------------------------------------------
    function syncBrandingAndContact() {
        // Logo & Nav
        const navLogoTitle = document.getElementById("navLogoTitle");
        const navLogoSub = document.getElementById("navLogoSub");
        if (navLogoTitle && cfg.branding.logoTitle) navLogoTitle.textContent = cfg.branding.logoTitle;
        if (navLogoSub && cfg.branding.logoSub) navLogoSub.textContent = cfg.branding.logoSub;

        // Discord contact display
        const contactDiscordDisplay = document.getElementById("contactDiscordDisplay");
        const contactWaDisplay = document.getElementById("contactWaDisplay");
        if (contactDiscordDisplay) {
            if (cfg.contact.discordDisplay) contactDiscordDisplay.textContent = cfg.contact.discordDisplay;
            if (cfg.contact.discordUrl) contactDiscordDisplay.href = cfg.contact.discordUrl;
        } else if (contactWaDisplay && cfg.contact.discordDisplay) {
            contactWaDisplay.textContent = cfg.contact.discordDisplay;
        }

        // Hero Discord Button Link
        const heroDiscordBtn = document.getElementById("heroDiscordBtn");
        if (heroDiscordBtn && cfg.contact.discordUrl) {
            heroDiscordBtn.href = cfg.contact.discordUrl;
        }

        // General contact info
        const contactEmail = document.getElementById("contactEmail");
        const contactAddress = document.getElementById("contactAddress");
        const contactHours = document.getElementById("contactHours");
        const footerCopyright = document.getElementById("footerCopyright");

        if (contactEmail && cfg.contact.email) contactEmail.textContent = cfg.contact.email;
        if (contactAddress && cfg.contact.address) contactAddress.textContent = cfg.contact.address;
        if (contactHours && cfg.contact.operatingHours) contactHours.textContent = cfg.contact.operatingHours;
        if (footerCopyright && cfg.branding.copyrightText) footerCopyright.textContent = cfg.branding.copyrightText;

        // Floating Discord Button Link
        const floatingDiscordBtn = document.getElementById("floatingDiscordBtn") || document.getElementById("floatingWaBtn");
        if (floatingDiscordBtn && cfg.contact.discordUrl) {
            floatingDiscordBtn.href = cfg.contact.discordUrl;
        }
    }


    // ---------------------------------------------------------------------
    // 2. RENDER PAKET PERNIKAHAN & DROPDOWN FORM
    // ---------------------------------------------------------------------
    const packageContainer = document.getElementById("packageContainer");
    const packageSelect = document.getElementById("packageSelect");

    function renderPackages() {
        if (!packageContainer || !cfg.packages || cfg.packages.length === 0) return;

        packageContainer.innerHTML = "";

        // Update dropdown select form options juga
        if (packageSelect) {
            packageSelect.innerHTML = `<option value="">-- Pilih Paket Pilihan Anda --</option>`;
        }

        cfg.packages.forEach((pkg) => {
            // Render card
            const card = document.createElement("div");
            card.className = `package-card ${pkg.featured ? "featured" : ""}`;

            let badgeHtml = "";
            if (pkg.badge) {
                badgeHtml = `
                    <div class="package-badge ${pkg.featured ? "badge-popular" : "badge-luxury"}">
                        <i class="fa-solid ${pkg.featured ? "fa-fire" : "fa-crown"}"></i>
                        <span>${pkg.badge}</span>
                    </div>
                `;
            }

            card.innerHTML = `
                ${badgeHtml}

                <div class="package-header">
                    <h3 class="package-name">${pkg.name}</h3>
                    <span class="package-capacity"><i class="fa-solid fa-users"></i> ${pkg.capacity}</span>
                    <p class="package-description">${pkg.description}</p>
                </div>

                <div class="package-pricing">
                    <span class="currency">Rp</span>
                    <span class="price-value">${pkg.priceDisplay}</span>
                    <span class="period">/ paket acara</span>
                </div>

                <div class="package-divider"></div>

                <div class="package-features-wrap">
                    <p class="features-title">Fasilitas yang Termasuk:</p>
                    <ul class="package-features">
                        ${pkg.features.map(feat => `
                            <li>
                                <i class="fa-solid fa-circle-check"></i>
                                <span>${feat}</span>
                            </li>
                        `).join("")}
                    </ul>
                </div>

                <button class="package-button ${pkg.featured ? "btn-featured" : ""}" onclick="choosePackage('${pkg.name}')">
                    <span>Pilih Paket ${pkg.name}</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </button>
            `;

            packageContainer.appendChild(card);

            // Populate form select
            if (packageSelect) {
                const opt = document.createElement("option");
                opt.value = pkg.name;
                opt.textContent = `${pkg.name} Package (Rp ${pkg.priceDisplay})`;
                packageSelect.appendChild(opt);
            }
        });

        // Add custom package option at the end of dropdown
        if (packageSelect) {
            const customOpt = document.createElement("option");
            customOpt.value = "Custom";
            customOpt.textContent = "Custom Package (Konsultasi Khusus)";
            packageSelect.appendChild(customOpt);
        }
    }


    // ---------------------------------------------------------------------
    // 3. FUNGSI CHOOSE PACKAGE DARI TOMBOL
    // ---------------------------------------------------------------------
    window.choosePackage = function (packageName) {
        if (packageSelect) {
            packageSelect.value = packageName;
            packageSelect.classList.add("input-highlight");
            setTimeout(() => {
                packageSelect.classList.remove("input-highlight");
            }, 1600);
        }

        // Sinkronkan juga ke kalkulator jika ada
        const matchingRadio = document.querySelector(`input[name="calcBasePackage"][data-name="${packageName}"]`);
        if (matchingRadio) {
            matchingRadio.checked = true;
            updateCalculator();
        }

        const contactSection = document.getElementById("contact");
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: "smooth" });
        }

        showToast(`Paket ${packageName} dipilih! Silakan isi formulir konsultasi.`);
    };


    // ---------------------------------------------------------------------
    // 4. KALKULATOR ESTIMASI BIAYA & ADD-ON INTERAKTIF
    // ---------------------------------------------------------------------
    const calcPackagesContainer = document.getElementById("calcPackagesContainer");
    const calcAddonsContainer = document.getElementById("calcAddonsContainer");
    const calcSelectedPkgName = document.getElementById("calcSelectedPkgName");
    const calcSelectedPkgPrice = document.getElementById("calcSelectedPkgPrice");
    const calcSelectedAddonsList = document.getElementById("calcSelectedAddonsList");
    const calcAddonsCount = document.getElementById("calcAddonsCount");
    const calcTotalDisplay = document.getElementById("calcTotalDisplay");
    const calcWhatsAppBtn = document.getElementById("calcWhatsAppBtn");
    const calcResetBtn = document.getElementById("calcResetBtn");

    let currentSelectedPkg = null;
    let selectedAddonIds = new Set();

    function initCalculator() {
        if (!calcPackagesContainer || !calcAddonsContainer) return;

        // Render Radio Paket Utama
        calcPackagesContainer.innerHTML = "";
        cfg.packages.forEach((pkg, idx) => {
            const isDefault = pkg.featured || idx === 0;
            if (isDefault && !currentSelectedPkg) {
                currentSelectedPkg = pkg;
            }

            const radioItem = document.createElement("div");
            radioItem.className = "calc-package-radio";
            radioItem.innerHTML = `
                <input type="radio" id="calcPkg_${pkg.id}" name="calcBasePackage" value="${pkg.id}" data-name="${pkg.name}" ${isDefault ? "checked" : ""}>
                <label for="calcPkg_${pkg.id}" class="calc-package-card">
                    <div class="pkg-radio-top">
                        <span class="pkg-name">Paket ${pkg.name}</span>
                        <div class="pkg-check-indicator"><i class="fa-solid fa-check"></i></div>
                    </div>
                    <div class="pkg-price">Rp ${pkg.priceDisplay}</div>
                    <div class="pkg-guest"><i class="fa-solid fa-users"></i> ${pkg.capacity}</div>
                </label>
            `;

            radioItem.querySelector("input").addEventListener("change", (e) => {
                const chosen = cfg.packages.find(p => p.id === e.target.value);
                if (chosen) {
                    currentSelectedPkg = chosen;
                    updateCalculator();
                }
            });

            calcPackagesContainer.appendChild(radioItem);
        });

        // Render Checkbox Add-ons
        calcAddonsContainer.innerHTML = "";
        cfg.calculatorAddons.forEach((addon) => {
            const addonItem = document.createElement("div");
            addonItem.className = "calc-addon-item";
            addonItem.innerHTML = `
                <input type="checkbox" id="addon_${addon.id}" value="${addon.id}">
                <label for="addon_${addon.id}" class="calc-addon-label">
                    <div class="calc-addon-check"><i class="fa-solid fa-check"></i></div>
                    <div class="calc-addon-info">
                        <span class="calc-addon-tag">${addon.category}</span>
                        <span class="calc-addon-title">${addon.name}</span>
                        <span class="calc-addon-desc">${addon.description}</span>
                        <span class="calc-addon-price">+ ${formatRupiah(addon.price)}</span>
                    </div>
                </label>
            `;

            addonItem.querySelector("input").addEventListener("change", (e) => {
                if (e.target.checked) {
                    selectedAddonIds.add(addon.id);
                } else {
                    selectedAddonIds.delete(addon.id);
                }
                updateCalculator();
            });

            calcAddonsContainer.appendChild(addonItem);
        });

        // Reset Button
        if (calcResetBtn) {
            calcResetBtn.addEventListener("click", () => {
                selectedAddonIds.clear();
                const allCheckboxes = calcAddonsContainer.querySelectorAll('input[type="checkbox"]');
                allCheckboxes.forEach(cb => cb.checked = false);

                // Reset to featured package or first package
                const defaultPkg = cfg.packages.find(p => p.featured) || cfg.packages[0];
                if (defaultPkg) {
                    currentSelectedPkg = defaultPkg;
                    const radio = document.getElementById(`calcPkg_${defaultPkg.id}`);
                    if (radio) radio.checked = true;
                }

                updateCalculator();
                showToast("Kalkulator direset ke pilihan awal.");
            });
        }

        // Discord CTA Button
        if (calcWhatsAppBtn) {
            calcWhatsAppBtn.addEventListener("click", sendCalculatorEstimateToDiscord);
        }

        updateCalculator();
    }

    function updateCalculator() {
        if (!currentSelectedPkg) return;

        // Base package summary
        if (calcSelectedPkgName) {
            calcSelectedPkgName.textContent = `Paket ${currentSelectedPkg.name} (${currentSelectedPkg.badge || "Wedding Package"})`;
        }
        if (calcSelectedPkgPrice) {
            calcSelectedPkgPrice.textContent = formatRupiah(currentSelectedPkg.rawPrice);
        }

        // Add-ons summary calculation
        let addonsTotal = 0;
        const chosenAddons = [];

        selectedAddonIds.forEach(id => {
            const addon = cfg.calculatorAddons.find(a => a.id === id);
            if (addon) {
                addonsTotal += addon.price;
                chosenAddons.push(addon);
            }
        });

        if (calcAddonsCount) {
            calcAddonsCount.textContent = chosenAddons.length;
        }

        if (calcSelectedAddonsList) {
            if (chosenAddons.length === 0) {
                calcSelectedAddonsList.innerHTML = `
                    <li style="color: var(--gray); font-style: italic; background: none; border-left: none; padding-left: 0;">
                        Belum ada add-on dipilih
                    </li>
                `;
            } else {
                calcSelectedAddonsList.innerHTML = chosenAddons.map(item => `
                    <li>
                        <span>${item.name} (+${formatRupiah(item.price)})</span>
                        <button class="remove-addon-btn" onclick="window.removeCalculatorAddon('${item.id}')" title="Hapus add-on">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </li>
                `).join("");
            }
        }

        // Grand Total
        const grandTotal = currentSelectedPkg.rawPrice + addonsTotal;
        if (calcTotalDisplay) {
            calcTotalDisplay.textContent = formatRupiah(grandTotal);
        }
    }

    // Window helper to remove an addon from summary list
    window.removeCalculatorAddon = function (addonId) {
        selectedAddonIds.delete(addonId);
        const cb = document.getElementById(`addon_${addonId}`);
        if (cb) cb.checked = false;
        updateCalculator();
    };

    function sendCalculatorEstimateToDiscord() {
        if (!currentSelectedPkg) return;

        let addonsTotal = 0;
        const chosenAddons = [];
        selectedAddonIds.forEach(id => {
            const addon = cfg.calculatorAddons.find(a => a.id === id);
            if (addon) {
                addonsTotal += addon.price;
                chosenAddons.push(addon);
            }
        });

        const grandTotal = currentSelectedPkg.rawPrice + addonsTotal;
        const brand = cfg.branding.brandName || "Everlasting Wedding";

        let addonsText = "- Tidak ada add-on tambahan";
        if (chosenAddons.length > 0) {
            addonsText = chosenAddons.map((item, i) => `  ${i + 1}. ${item.name} (${formatRupiah(item.price)})`).join("\n");
        }

        const msg = 
`Halo Zantofa (${brand})! ✨

Saya telah melakukan simulasi perhitungan paket pernikahan melalui Kalkulator Website:
━━━━━━━━━━━━━━━━━━━━
💎 **Paket Utama:** Paket ${currentSelectedPkg.name} (${formatRupiah(currentSelectedPkg.rawPrice)})
👥 **Kapasitas:** ${currentSelectedPkg.capacity}

✨ **Opsi Add-on Terpilih:**
${addonsText}

💰 **Estimasi Total Investasi:** ${formatRupiah(grandTotal)}
━━━━━━━━━━━━━━━━━━━━

Mohon info ketersediaan tanggal dan konsultasi konsep di Discord. Terima kasih! 🙏`;

        // Salin teks ke clipboard agar dapat langsung dipaste di Discord
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(msg).catch(() => {});
        }

        const discordURL = cfg.contact.discordUrl || "https://discord.gg/zantofa";
        showToast("Rincian estimasi disalin! Membuka Discord Zantofa...", "fa-discord");
        window.open(discordURL, "_blank");
    }


    // ---------------------------------------------------------------------
    // 5. LIVE THEME PALETTE SWITCHER
    // ---------------------------------------------------------------------
    const themeSwitcher = document.getElementById("themeSwitcher");
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const themeCloseBtn = document.getElementById("themeCloseBtn");
    const themeOptionsContainer = document.getElementById("themeOptionsContainer");

    function initThemeSwitcher() {
        if (!themeSwitcher || !themeOptionsContainer) return;

        // Load saved theme or default 'champagne'
        const savedTheme = localStorage.getItem("everlasting_wedding_theme") || "champagne";
        applyTheme(savedTheme, false);

        // Render Theme Buttons
        themeOptionsContainer.innerHTML = "";
        cfg.themes.forEach(th => {
            const btn = document.createElement("button");
            btn.className = `theme-option-btn ${th.id === savedTheme ? "active" : ""}`;
            btn.setAttribute("data-theme-id", th.id);
            btn.innerHTML = `
                <span class="theme-color-dot" style="background-color: ${th.color};"></span>
                <span class="theme-name">${th.name}</span>
                <span class="theme-badge">${th.badgeText}</span>
            `;

            btn.addEventListener("click", () => {
                applyTheme(th.id, true);
                themeSwitcher.classList.remove("active");
            });

            themeOptionsContainer.appendChild(btn);
        });

        // Toggle panel
        if (themeToggleBtn) {
            themeToggleBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                themeSwitcher.classList.toggle("active");
            });
        }

        if (themeCloseBtn) {
            themeCloseBtn.addEventListener("click", () => {
                themeSwitcher.classList.remove("active");
            });
        }

        // Click outside closes panel
        document.addEventListener("click", (e) => {
            if (!themeSwitcher.contains(e.target)) {
                themeSwitcher.classList.remove("active");
            }
        });
    }

    function applyTheme(themeId, notify = false) {
        if (themeId === "champagne") {
            document.documentElement.removeAttribute("data-theme");
        } else {
            document.documentElement.setAttribute("data-theme", themeId);
        }

        localStorage.setItem("everlasting_wedding_theme", themeId);

        // Update active class on buttons
        const allBtns = document.querySelectorAll(".theme-option-btn");
        allBtns.forEach(b => {
            if (b.getAttribute("data-theme-id") === themeId) {
                b.classList.add("active");
            } else {
                b.classList.remove("active");
            }
        });

        if (notify) {
            const foundTheme = cfg.themes.find(t => t.id === themeId);
            const themeName = foundTheme ? foundTheme.name : themeId;
            showToast(`Tema diubah ke: ${themeName}`);
        }
    }


    // ---------------------------------------------------------------------
    // 6. GALLERY & LIGHTBOX MODAL
    // ---------------------------------------------------------------------
    const galleryContainer = document.getElementById("galleryContainer");
    const lightboxModal = document.getElementById("lightboxModal");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCategory = document.getElementById("lightboxCategory");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxDesc = document.getElementById("lightboxDesc");
    const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
    const lightboxPrevBtn = document.getElementById("lightboxPrevBtn");
    const lightboxNextBtn = document.getElementById("lightboxNextBtn");

    let currentLightboxIndex = 0;
    const galleryItemsData = cfg.gallery && cfg.gallery.length > 0 ? cfg.gallery : [];

    function initGalleryAndLightbox() {
        if (galleryContainer && galleryItemsData.length > 0) {
            galleryContainer.innerHTML = "";
            galleryItemsData.forEach((item, idx) => {
                const itemEl = document.createElement("div");
                itemEl.className = `gallery-item ${item.isLarge ? "large" : ""}`;
                itemEl.innerHTML = `
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    <div class="gallery-overlay">
                        <span class="gallery-category">${item.category}</span>
                        <h4>${item.title}</h4>
                        <div class="gallery-icon"><i class="fa-solid fa-magnifying-glass-plus"></i></div>
                    </div>
                `;

                itemEl.addEventListener("click", () => {
                    openLightbox(idx);
                });

                galleryContainer.appendChild(itemEl);
            });
        } else if (galleryContainer) {
            // Jika ada markup statis yang sudah ada, pasang event listener
            const staticItems = galleryContainer.querySelectorAll(".gallery-item");
            staticItems.forEach((item, idx) => {
                item.addEventListener("click", () => {
                    openLightbox(idx);
                });
            });
        }

        if (lightboxCloseBtn) {
            lightboxCloseBtn.addEventListener("click", closeLightbox);
        }

        if (lightboxPrevBtn) {
            lightboxPrevBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                navigateLightbox(-1);
            });
        }

        if (lightboxNextBtn) {
            lightboxNextBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                navigateLightbox(1);
            });
        }

        if (lightboxModal) {
            lightboxModal.addEventListener("click", (e) => {
                if (e.target === lightboxModal) {
                    closeLightbox();
                }
            });
        }

        // Keyboard Controls (ESC, Panah Kiri, Panah Kanan)
        document.addEventListener("keydown", (e) => {
            if (!lightboxModal || !lightboxModal.classList.contains("active")) return;

            if (e.key === "Escape") {
                closeLightbox();
            } else if (e.key === "ArrowLeft") {
                navigateLightbox(-1);
            } else if (e.key === "ArrowRight") {
                navigateLightbox(1);
            }
        });
    }

    function openLightbox(index) {
        if (!lightboxModal || galleryItemsData.length === 0) return;
        currentLightboxIndex = index;
        updateLightboxContent();
        lightboxModal.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        if (!lightboxModal) return;
        lightboxModal.classList.remove("active");
        document.body.style.overflow = "";
    }

    function navigateLightbox(direction) {
        if (galleryItemsData.length === 0) return;
        currentLightboxIndex = (currentLightboxIndex + direction + galleryItemsData.length) % galleryItemsData.length;
        updateLightboxContent();
    }

    function updateLightboxContent() {
        const item = galleryItemsData[currentLightboxIndex];
        if (!item) return;

        if (lightboxImg) lightboxImg.src = item.image;
        if (lightboxCategory) lightboxCategory.textContent = item.category;
        if (lightboxTitle) lightboxTitle.textContent = item.title;
        if (lightboxDesc) lightboxDesc.textContent = item.caption;
    }


    // ---------------------------------------------------------------------
    // 7. TOAST NOTIFIKASI
    // ---------------------------------------------------------------------
    const toastContainer = document.getElementById("toastContainer");

    function showToast(message, iconClass = "fa-circle-check") {
        if (!toastContainer) return;

        const toast = document.createElement("div");
        toast.className = "toast";
        toast.innerHTML = `
            <i class="fa-solid ${iconClass}"></i>
            <span>${message}</span>
        `;

        toastContainer.appendChild(toast);

        // Animate in
        requestAnimationFrame(() => {
            toast.classList.add("show");
        });

        // Remove after 3.2s
        setTimeout(() => {
            toast.classList.remove("show");
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 350);
        }, 3200);
    }
    window.showToast = showToast;


    // ---------------------------------------------------------------------
    // 8. NAVBAR & SCROLL INTERACTIONS
    // ---------------------------------------------------------------------
    const navbar = document.getElementById("navbar");
    const backToTopBtn = document.getElementById("backToTop");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");

    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY;

        // Navbar blur on scroll
        if (navbar) {
            if (scrollY > 60) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        }

        // Back to Top button visibility
        if (backToTopBtn) {
            if (scrollY > 400) {
                backToTopBtn.classList.add("visible");
            } else {
                backToTopBtn.classList.remove("visible");
            }
        }

        // Active section indicator
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 130;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // ---------------------------------------------------------------------
    // 9. MOBILE NAVIGATION MENU
    // ---------------------------------------------------------------------
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const isActive = navMenu.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", isActive);

            const icon = menuToggle.querySelector("i");
            if (icon) {
                if (isActive) {
                    icon.classList.remove("fa-bars");
                    icon.classList.add("fa-xmark");
                } else {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            }
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                const icon = menuToggle.querySelector("i");
                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            });
        });
    }


    // ---------------------------------------------------------------------
    // 10. FAQ ACCORDION INTERACTION
    // ---------------------------------------------------------------------
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        if (question && answer) {
            question.addEventListener("click", () => {
                const isCurrentlyActive = item.classList.contains("active");

                // Tutup item lain
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove("active");
                        const otherAnswer = otherItem.querySelector(".faq-answer");
                        if (otherAnswer) otherAnswer.style.maxHeight = null;
                    }
                });

                if (isCurrentlyActive) {
                    item.classList.remove("active");
                    answer.style.maxHeight = null;
                } else {
                    item.classList.add("active");
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }
            });
        }
    });


    // ---------------------------------------------------------------------
    // 11. CONTACT FORM → DISCORD ZANTOFA INTEGRATION
    // ---------------------------------------------------------------------
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name") ? document.getElementById("name").value.trim() : "";
            const phone = document.getElementById("phone") ? document.getElementById("phone").value.trim() : "";
            const selectedPackage = document.getElementById("packageSelect") ? document.getElementById("packageSelect").value : "";
            const message = document.getElementById("message") ? document.getElementById("message").value.trim() : "";

            const brand = cfg.branding.brandName || "Everlasting Wedding";
            const packageLabel = selectedPackage ? `${selectedPackage} Package` : "Belum ditentukan / Konsultasi Custom";

            const discordMessage = 
`Halo Zantofa (${brand})! ✨

Saya ingin berkonsultasi mengenai rencana pernikahan:
━━━━━━━━━━━━━━━━━━━━
👰🤵 **Nama Pasangan:** ${name || "-"}
📱 **Username Discord / Kontak:** ${phone || "-"}
💎 **Pilihan Paket:** ${packageLabel}
💬 **Rencana & Catatan:**
${message || "Mohon informasi ketersediaan tanggal dan jadwal konsultasi di Discord."}
━━━━━━━━━━━━━━━━━━━━

Mohon info lebih lanjut di Discord. Terima kasih! 🙏`;

            // Salin pesan ke clipboard
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(discordMessage).catch(() => {});
            }

            const discordURL = cfg.contact.discordUrl || "https://discord.gg/zantofa";
            showToast("Pesan konsultasi disalin! Membuka Discord Zantofa...", "fa-discord");
            window.open(discordURL, "_blank");
        });
    }


    // ---------------------------------------------------------------------
    // 13. SCROLL REVEAL ANIMATIONS
    // ---------------------------------------------------------------------
    const animatedElements = document.querySelectorAll(
        ".service-card, .package-card, .testimonial-card, .gallery-item, .stat-card, .about-image-wrap, .about-content, .calc-block, .calc-summary-card"
    );

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -30px 0px"
            }
        );

        animatedElements.forEach(el => {
            el.classList.add("reveal-init");
            revealObserver.observe(el);
        });
    }


    // ---------------------------------------------------------------------
    // 14. INITIALIZE ALL ON DOM READY
    // ---------------------------------------------------------------------
    document.addEventListener("DOMContentLoaded", () => {
        syncBrandingAndContact();
        renderPackages();
        initCalculator();
        initThemeSwitcher();
        initGalleryAndLightbox();
    });

    // Jalankan sinkronisasi awal
    syncBrandingAndContact();
    renderPackages();
    initCalculator();
    initThemeSwitcher();
    initGalleryAndLightbox();

})();