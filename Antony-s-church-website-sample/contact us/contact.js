const addressTa = "புனித அந்தோணியார் திருத்தலம்,\n" + (document.documentElement.dataset.addressTa || "வி.இ. சாலை, அந்தோணியார் கோவில், சண்முகபுரம்,\nதூத்துக்குடி, தமிழ்நாடு 628001");

/* ==============================
   TRANSLATIONS (English / Tamil)
============================== */

const translatePage = pageText("[data-key]");
const tamil = {
        churchName: "புனித அந்தோணியார் திருத்தலம்",
        navHome: "முகப்பு",
        navAbout: "எங்களைப் பற்றி",
        navMass: "திருப்பலி நேரங்கள்",
        navMinistries: "பணிக்குழுக்கள்",
        navEvents: "நிகழ்வுகள்",
        navGallery: "புகைப்படத் தொகுப்பு",
        navContact: "தொடர்புக்கு",

        heroTagline: "நாங்கள் உங்களுக்காக இருக்கிறோம்",
        heroTitle: "எங்களைத் தொடர்பு கொள்ளுங்கள்",
        heroDescription:
            "ஜெப விண்ணப்பங்கள், திருப்பலி நோக்கங்கள், நிகழ்வுகள் அல்லது பங்கு தொடர்பான எந்தக் கேள்விக்கும் எங்களை அணுகுங்கள். உங்களிடமிருந்து கேட்க ஆவலுடன் இருக்கிறோம்.",
        heroButton: "இருப்பிடத்தைக் காண்க",

        infoTagline: "தொடர்பு கொள்ள",
        infoTitle: "எங்களை அணுகும் வழிகள்",
        infoDescription:
            "பங்கு அலுவலகத்தைத் தொடர்பு கொள்ள கீழே உள்ள விவரங்களைப் பயன்படுத்தலாம்.",
        visitTitle: "நேரில் வாருங்கள்",
        visitLabel: "திருத்தல முகவரி",
        visitValue: addressTa,
        callTitle: "அழையுங்கள்",
        callLabel: "பங்கு அலுவலகம்",
        emailTitle: "மின்னஞ்சல் அனுப்புங்கள்",
        emailLabel: "பொது விசாரணைகள்",
        hoursTitle: "அலுவலக நேரம்",
        hoursLabel: "பங்கு அலுவலகம்",
        mapTagline: "எங்களைக் கண்டறிய",
        mapTitle: "எங்கள் இருப்பிடம்",
        mapNote:
            "வாகன நிறுத்துமிடம் மற்றும் வழிகாட்டுதலைப் பங்கு அலுவலகத்தில் உறுதிப்படுத்திக்கொள்ளலாம்.",

        prayerTitle: "நாங்கள் உங்களுக்காக ஜெபிக்கிறோம்",
        prayerDescription:
            "உங்கள் ஜெப நோக்கங்களை எங்களுடன் பகிர்ந்துகொள்ளுங்கள்; கிறிஸ்துவில் ஒரே குடும்பமாக இணைந்து ஜெபிப்போம்.",
        backHome: "முகப்புப் பக்கத்திற்குத் திரும்பு",

        footerTagline: "நம்புங்கள் • ஜெபியுங்கள் • நல்லது நடக்கும்",
        quickLinks: "விரைவு இணைப்புகள்",
        footerContact: "தொடர்புக்கு",
        location: "📍 " + addressTa,
        copyrightFull: "© " + new Date().getFullYear() + " புனித அந்தோணியார் திருத்தலம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை."
};

/* ==============================
   LANGUAGE SWITCH
============================== */

const englishBtn = document.getElementById("englishBtn");
const tamilBtn = document.getElementById("tamilBtn");



function setLanguage(language) {
    translatePage(language, tamil, "தொடர்பு மற்றும் வழிகாட்டி | தூத்துக்குடி மார்க்கெட் அந்தோணியார் திருத்தலம்");
    englishBtn.setAttribute("aria-pressed", language === "en");
    tamilBtn.setAttribute("aria-pressed", language === "ta");
    document.documentElement.lang = language;

    englishBtn.classList.toggle("active", language === "en");
    tamilBtn.classList.toggle("active", language === "ta");

    try {
        localStorage.setItem("churchLanguage", language);
    } catch (error) {
        // The language switch still works if storage is unavailable.
    }
}

englishBtn.addEventListener("click", () => setLanguage("en"));
tamilBtn.addEventListener("click", () => setLanguage("ta"));

/* ==============================
   START-UP: restore saved language
============================== */

let savedLanguage = "en";

try {
    savedLanguage = localStorage.getItem("churchLanguage") || "en";
} catch (error) {
    savedLanguage = "en";
}

setLanguage(savedLanguage === "ta" ? "ta" : "en");
