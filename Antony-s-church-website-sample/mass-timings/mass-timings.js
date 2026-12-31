const originalPageTitle = document.title;
const originalCopyright = document.querySelector(".copyright").textContent;
document.addEventListener("DOMContentLoaded", function () {

    const englishBtn = document.getElementById("englishBtn");
    const tamilBtn = document.getElementById("tamilBtn");

    /* =========================================
       TAMIL TRANSLATIONS
    ========================================= */

    const translations = {

        // Shrine Name
        "St. Antony's Shrine":
            "புனித அந்தோணியார் திருத்தலம்",

        // Navigation
        "Home": "முகப்பு",
        "About": "எங்களைப் பற்றி",
        "Mass Timings": "திருப்பலி நேரங்கள்",
        "Ministries": "பங்குப் பணிகள்",
        "Events": "நிகழ்வுகள்",
        "Gallery": "புகைப்படத் தொகுப்பு",
        "Contact": "தொடர்பு",

        // Section Heading
        "JOIN US IN PRAYER":
            "எங்களுடன் இணைந்து ஜெபியுங்கள்",

        "Weekly Mass Schedule":
            "வாராந்திர திருப்பலி நேரங்கள்",

        "Please check the timings below before attending.":
            "திருப்பலியில் பங்கேற்பதற்கு முன் கீழே உள்ள நேரங்களைச் சரிபார்க்கவும்.",

        // Sunday Mass
        "Sunday Mass":
            "ஞாயிற்றுக்கிழமை திருப்பலி",

        "Holy Mass":
            "திருப்பலி",

        // Weekday Mass
        "Weekday Mass":
            "வாரநாள் திருப்பலி",

        "first thursday":
            "முதல் வியாழக்கிழமை",

        "Fridays":
            "வெள்ளிக்கிழமைகள்",

        // Tuesday Mass
        "TUESDAY MASS":
            "செவ்வாய்க்கிழமை திருப்பலி",

        // Timing Note
        "Note: Mass timings may change on feast days and special occasions.":
            "குறிப்பு: திருவிழா நாட்களிலும் சிறப்பு நிகழ்வுகளின்போதும் திருப்பலி நேரங்கள் மாறக்கூடும்.",

        // Prayer Section
        "Come and Pray With Us":
            "எங்களுடன் இணைந்து ஜெபிக்க வாருங்கள்",

        "Let us gather in faith, share in prayer, and grow together in God's love.":
            "நம்பிக்கையில் ஒன்றுகூடி, ஜெபத்தில் இணைந்து, இறைவனின் அன்பில் ஒன்றாக வளர்வோம்.",

        "Back to Home":
            "முகப்புப் பக்கத்திற்குத் திரும்புக",

        // Footer
        "hope • Pray • good happens":
            "நம்புங்கள் • ஜெபியுங்கள் • நல்லது நடக்கும்",

        "Quick Links":
            "விரைவு இணைப்புகள்",

        "📍 St. Antony's Shrine":
            "📍 புனித அந்தோணியார் திருத்தலம்"
    };


    /* =========================================
       STORE ORIGINAL ENGLISH CONTENT
    ========================================= */

    // Read the schedule from the HTML so both languages use the same times.
    function translateTiming(text) {
        return text
            .replace(/\s*,\s*/g, ", ")
            .replace(/\b(1[0-2]|0?[1-9]):([0-5]\d)\s*(AM|PM)\b/gi,
                (_, hour, minutes, period) => {
                    const h = Number(hour) % 12 + (period.toUpperCase() === "PM" ? 12 : 0);
                    let label;
                    if (h === 0 && minutes === "00") label = "நள்ளிரவு";
                    else if (h < 4) label = "இரவு";
                    else if (h < 6) label = "அதிகாலை";
                    else if (h < 12) label = "காலை";
                    else if (h === 12 && minutes === "00") label = "நண்பகல்";
                    else if (h < 16) label = "பிற்பகல்";
                    else if (h < 19) label = "மாலை";
                    else label = "இரவு";
                    return `${label} ${hour}:${minutes} மணி`;
                })
            .replace(/\s*aaradhanai\b/i, " – நற்கருணை ஆராதனை");
    }

    const originalTexts = new Map();

    const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT
    );

    let node;

    while ((node = walker.nextNode())) {

        const parent = node.parentElement;

        if (!parent) continue;

        if (parent.closest(
            "script, style, .language-switch, .copyright, .published"
        )) {
            continue;
        }

        const text = node.nodeValue
            .replace(/\s+/g, " ")
            .trim();

        const tamil = parent.closest(".timing-value")
            ? translateTiming(text)
            : translations[text];

        if (typeof tamil === "string" && tamil !== text) {

            originalTexts.set(node, {
                original: node.nodeValue,
                tamil
            });

        }
    }


    /* =========================================
       CHANGE LANGUAGE
    ========================================= */

    function changeLanguage(language) {

        const isTamil = language === "ta";

        document.documentElement.lang = language;

        // Translate page content
        originalTexts.forEach((data, textNode) => {

            textNode.nodeValue = isTamil
                ? data.tamil
                : data.original;

        });

        // Update language buttons
        englishBtn.classList.toggle("active", !isTamil);
        tamilBtn.classList.toggle("active", isTamil);

        englishBtn.setAttribute("aria-pressed", !isTamil);
        tamilBtn.setAttribute("aria-pressed", isTamil);
        document.querySelector(".main-navigation nav").setAttribute(
            "aria-label", isTamil ? "முதன்மை வழிசெலுத்தல்" : "Main navigation"
        );

        // Update browser tab title
        document.title = isTamil
            ? "திருப்பலி நேரங்கள் | தூத்துக்குடி மார்க்கெட் அந்தோணியார் திருத்தலம்"
            : originalPageTitle;

        // Update copyright
        const copyright = document.querySelector(".copyright");
        const year = new Date().getFullYear();

        if (copyright) {

            copyright.textContent = isTamil
                ? `© ${year} புனித அந்தோணியார் திருத்தலம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.`
                : originalCopyright;

        }

        // Save language across all pages
        try {
            localStorage.setItem("churchLanguage", language);
        } catch (error) {
            console.warn("Language preference could not be saved.");
        }

    }


    /* =========================================
       LANGUAGE BUTTON EVENTS
    ========================================= */

    englishBtn.addEventListener("click", function () {
        changeLanguage("en");
    });

    tamilBtn.addEventListener("click", function () {
        changeLanguage("ta");
    });


    /* =========================================
       RESTORE PREVIOUS LANGUAGE
    ========================================= */

    let savedLanguage = "en";

    try {
        savedLanguage =
            localStorage.getItem("churchLanguage") || "en";
    } catch (error) {
        savedLanguage = "en";
    }

    changeLanguage(savedLanguage === "ta" ? "ta" : "en");

});
