(() => {
    const bar = document.querySelector(".main-navigation");
    const hero = bar.previousElementSibling;
    if (hero?.matches("section")) {
        hero.classList.add("shrine-hero");
        hero.insertAdjacentHTML("beforeend", `
            <div class="hero-prayer">
                <div class="prayer-ornament" aria-hidden="true">
                    <svg viewBox="0 0 88 80" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M44 54C24 33 43 16 44 4c1 12 20 29 0 50Z"/>
                        <path d="M44 54C19 52 24 27 6 21c14-2 23 3 28 10M44 54c25-2 20-27 38-33-14-2-23 3-28 10"/>
                        <path d="M44 54Q32 37 19 33M44 54Q56 37 69 33M44 54V23M44 54v22"/>
                        <path d="M44 55C29 43 16 48 7 56c15-5 23 12 37-1Zm0 0c15-12 28-7 37 1-15-5-23 12-37-1Z"/>
                        <path d="M44 74Q33 60 23 64q9 10 21 10Zm0-4q9-11 18-9-5 9-18 9Z"/>
                    </svg>
                </div>
                <div lang="en">
                    <p class="prayer-name">St. Antony of Padua,</p>
                    <p class="prayer-response">pray for us.</p>
                    <p class="prayer-petition"><span>You held the Child Jesus in your arms.</span> <span>Bring our families closer to Him.</span></p>
                </div>
                <div lang="ta">
                    <p class="prayer-name">பதுவை புனித அந்தோணியாரே,</p>
                    <p class="prayer-response">எங்களுக்காக வேண்டிக்கொள்ளும்.</p>
                    <p class="prayer-petition"><span>குழந்தை இயேசுவைக் கரங்களில் ஏந்தியவரே,</span> <span>எங்கள் குடும்பங்களை அவரிடம் அழைத்துச் செல்லும்.</span></p>
                </div>
            </div>`);
    }
    const nav = bar.querySelector("nav");
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "menu-toggle";
    nav.id = "main-menu";
    toggle.setAttribute("aria-controls", nav.id);
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML = '<span aria-hidden="true"></span>';
    bar.prepend(toggle);

    function translateMenu() {
        const tamil = document.documentElement.lang === "ta";
        toggle.setAttribute("aria-label", tamil ? "வழிசெலுத்தல் பட்டி" : "Navigation menu");
        nav.setAttribute("aria-label", tamil ? "முதன்மை வழிசெலுத்தல்" : "Main navigation");
    }
    translateMenu();
    new MutationObserver(translateMenu).observe(document.documentElement, {
        attributes: true, attributeFilter: ["lang"]
    });

    function closeMenu() {
        toggle.setAttribute("aria-expanded", "false");
    }
    toggle.addEventListener("click", () => {
        if (toggle.getAttribute("aria-expanded") === "true") return closeMenu();
        toggle.setAttribute("aria-expanded", "true");
        // The navigation starts below the hero and can be near the bottom of the screen.
        if (bar.getBoundingClientRect().bottom > window.innerHeight) {
            bar.scrollIntoView({ block: "nearest", behavior: "instant" });
        }
    });
    document.addEventListener("click", event => {
        if (!bar.contains(event.target) || event.target.closest("nav a")) closeMenu();
    });
    document.addEventListener("focusin", event => {
        if (!bar.contains(event.target)) closeMenu();
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
            closeMenu();
            toggle.focus();
        }
    });
    matchMedia("(max-width: 767px)").addEventListener("change", closeMenu);
    window.addEventListener("pageshow", closeMenu);
})();
