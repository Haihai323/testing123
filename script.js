(function () {
    const liveClock = document.getElementById("liveClock");
    const hostInfo = document.getElementById("hostInfo");
    const themeToggle = document.getElementById("themeToggle");
    const timerDisplay = document.getElementById("timerDisplay");
    const startPauseBtn = document.getElementById("startPauseBtn");
    const resetBtn = document.getElementById("resetBtn");
    const quoteText = document.getElementById("quoteText");
    const nextQuoteBtn = document.getElementById("nextQuoteBtn");
    const clickCount = document.getElementById("clickCount");

    let interactions = 0;
    function bumpInteraction() {
        interactions += 1;
        if (clickCount) clickCount.textContent = `Interactions: ${interactions}`;
    }

    // 1. Live clock & host detection
    function updateClock() {
        if (liveClock) {
            liveClock.textContent = new Date().toLocaleTimeString();
        }
    }
    updateClock();
    setInterval(updateClock, 1000);

    if (hostInfo) {
        hostInfo.textContent = window.location.hostname || "Local File";
    }

    // 2. Dark / Light theme toggle
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark");
            bumpInteraction();
        });
    }

    // 3. 25-minute Focus Timer
    const DEFAULT_SECONDS = 25 * 60;
    let remaining = DEFAULT_SECONDS;
    let timerId = null;

    function renderTimer() {
        const mins = String(Math.floor(remaining / 60)).padStart(2, "0");
        const secs = String(remaining % 60).padStart(2, "0");
        if (timerDisplay) timerDisplay.textContent = `${mins}:${secs}`;
    }

    if (startPauseBtn) {
        startPauseBtn.addEventListener("click", () => {
            bumpInteraction();
            if (timerId) {
                clearInterval(timerId);
                timerId = null;
                startPauseBtn.textContent = "Start";
            } else {
                startPauseBtn.textContent = "Pause";
                timerId = setInterval(() => {
                    if (remaining > 0) {
                        remaining -= 1;
                        renderTimer();
                    } else {
                        clearInterval(timerId);
                        timerId = null;
                        startPauseBtn.textContent = "Start";
                    }
                }, 1000);
            }
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            bumpInteraction();
            clearInterval(timerId);
            timerId = null;
            remaining = DEFAULT_SECONDS;
            if (startPauseBtn) startPauseBtn.textContent = "Start";
            renderTimer();
        });
    }

    // 4. Random Inspiration Quotes
    const quotes = [
        '"Small steady steps build remarkable things."',
        '"Ship it first, polish it into greatness."',
        '"Clean design is how it works, not just how it looks."',
        '"Every live website started as a single index.html."',
        '"Focus on clarity and everything else follows."'
    ];
    let quoteIdx = 0;

    if (nextQuoteBtn && quoteText) {
        nextQuoteBtn.addEventListener("click", () => {
            bumpInteraction();
            quoteIdx = (quoteIdx + 1) % quotes.length;
            quoteText.style.opacity = "0";
            setTimeout(() => {
                quoteText.textContent = quotes[quoteIdx];
                quoteText.style.opacity = "1";
            }, 180);
        });
    }
})();
