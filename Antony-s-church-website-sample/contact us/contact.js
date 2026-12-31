const addressEn = "St. Antony's Shrine,\nR522+W89, Anthoniyar Kovil Lane, Shanmugapuram,\nThoothukudi, Tamil Nadu 628001";
const addressTa = "புனித அந்தோணியார் திருத்தலம்,\nR522+W89, அந்தோணியார் கோவில் தெரு, சண்முகபுரம்,\nதூத்துக்குடி, தமிழ்நாடு 628001";

/* ==============================
   TRANSLATIONS (English / Tamil)
============================== */

const translations = {
    en: {
        churchName: "St. Antony's Shrine",
        navHome: "Home",
        navAbout: "About",
        navMass: "Mass Timings",
        navMinistries: "Ministries",
        navEvents: "Events",
        navGallery: "Gallery",
        navContact: "Contact",

        heroTagline: "WE ARE HERE FOR YOU",
        heroTitle: "Contact Us",
        heroDescription:
            "Reach out to us for prayer requests, Mass intentions, events or any question about our parish. We would love to hear from you.",
        heroButton: "View Location",

        infoTagline: "GET IN TOUCH",
        infoTitle: "Ways to Reach Us",
        infoDescription:
            "Use any of the details below to contact the parish office.",
        visitTitle: "Visit Us",
        visitLabel: "Shrine Address",
        visitValue: addressEn,
        callTitle: "Call Us",
        callLabel: "Parish Office",
        emailTitle: "Email Us",
        emailLabel: "General Enquiries",
        hoursTitle: "Office Hours",
        hoursLabel: "Parish Office",
        hoursValue: "9:00 AM- 12:00 PM",
         hoursValue2:"3:30 PM- 6:00 PM",



        mapTagline: "FIND US",
        mapTitle: "Our Location",
        mapNote: "Parking and directions can be confirmed with the parish office.",

        prayerTitle: "We Are Praying for You",
        prayerDescription:
            "Share your prayer intentions with us and let us pray together as one family in Christ.",
        backHome: "Back to Home",

        footerTagline: "hope • Pray • good happens",
        quickLinks: "Quick Links",
        footerContact: "Contact",
        location: "📍 " + addressEn,
        copyrightFull: "© " + new Date().getFullYear() + " St. Antony's Shrine. All Rights Reserved."
    },

    ta: {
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
        hoursValue: "காலை 9:00 மணி - நண்பகல் 12:00 மணி",
        hoursValue2: " மாலை 3:30 மணி -  மாலை 6:00 மணி",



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
    }
};

/* ==============================
   LANGUAGE SWITCH
============================== */

const englishBtn = document.getElementById("englishBtn");
const tamilBtn = document.getElementById("tamilBtn");



function setLanguage(language) {
    const words = translations[language];

    if (!words) return;

    document.title = language === "ta"
        ? "தொடர்பு மற்றும் வழிகாட்டி | தூத்துக்குடி மார்க்கெட் அந்தோணியார் திருத்தலம்"
        : "Contact & Directions | St. Antony's Shrine, Thoothukudi";
    englishBtn.setAttribute("aria-pressed", language === "en");
    tamilBtn.setAttribute("aria-pressed", language === "ta");
    document.documentElement.lang = language;

    document.querySelectorAll("[data-key]").forEach((element) => {
        const key = element.dataset.key;

        if (words[key] !== undefined) {
            element.textContent = words[key];
        }
    });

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
