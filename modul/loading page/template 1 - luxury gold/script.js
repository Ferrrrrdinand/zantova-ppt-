/**
 * Template 1: Luxury Royal Gold Loader Script
 * Handles percentage increment, status messaging, and seamless fade-out
 */

(function() {
    "use strict";

    const progressBar = document.getElementById("progressBar");
    const percentageText = document.getElementById("percentageText");
    const loaderStatus = document.getElementById("loaderStatus");
    const toggleLoopBtn = document.getElementById("toggleLoopBtn");
    const loopStatusText = document.getElementById("loopStatusText");

    const statusStages = [
        { at: 15, text: "Memuat tema kemewahan & font serif..." },
        { at: 45, text: "Menyelaraskan palet emas champagne..." },
        { at: 75, text: "Menyiapkan ornamen & galeri eksklusif..." },
        { at: 95, text: "Sentuhan akhir pengalaman istimewa..." },
        { at: 100, text: "Selamat Datang!" }
    ];

    let progress = 0;
    let isLoopMode = false;
    let progressInterval = null;

    function startLoadingSimulation() {
        progress = 0;
        document.body.classList.remove("loaded");

        clearInterval(progressInterval);
        progressInterval = setInterval(() => {
            // Random natural speed increment
            const increment = Math.floor(Math.random() * 6) + 2;
            progress += increment;

            if (progress >= 100) {
                progress = 100;
                clearInterval(progressInterval);

                updateUI(progress);

                if (isLoopMode) {
                    setTimeout(() => {
                        startLoadingSimulation();
                    }, 1200);
                } else {
                    setTimeout(() => {
                        document.body.classList.add("loaded");
                    }, 600);
                }
            } else {
                updateUI(progress);
            }
        }, 60);
    }

    function updateUI(val) {
        if (progressBar) progressBar.style.width = `${val}%`;
        if (percentageText) percentageText.textContent = `${val}%`;

        // Update status stage
        if (loaderStatus) {
            for (let i = statusStages.length - 1; i >= 0; i--) {
                if (val >= statusStages[i].at) {
                    loaderStatus.textContent = statusStages[i].text;
                    break;
                }
            }
        }
    }

    // Toggle Looping vs Auto-Finish
    if (toggleLoopBtn) {
        toggleLoopBtn.addEventListener("click", () => {
            isLoopMode = !isLoopMode;
            if (isLoopMode) {
                loopStatusText.textContent = "Mode: Looping Preview (Terus Berputar)";
                toggleLoopBtn.style.borderColor = "#c5a059";
                toggleLoopBtn.style.color = "#dfba73";
                startLoadingSimulation();
            } else {
                loopStatusText.textContent = "Mode: Simulasi Load (2.5s)";
                toggleLoopBtn.style.borderColor = "";
                toggleLoopBtn.style.color = "";
                startLoadingSimulation();
            }
        });
    }

    // Auto start on page load
    window.addEventListener("load", () => {
        startLoadingSimulation();
    });
})();
