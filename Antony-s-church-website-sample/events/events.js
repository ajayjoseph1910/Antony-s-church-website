const originalCopyright = document.querySelector(".copyright").textContent;
const translations = {
    "Quick Links": "விரைவு இணைப்புகள்",
    "hope • Pray • good happens": "நம்புங்கள் • ஜெபியுங்கள் • நல்லது நடக்கும்",
    "Home": "முகப்பு",
    "About": "எங்களைப் பற்றி",
    "Mass Timings": "திருப்பலி நேரங்கள்",
    "Ministries": "பணிக்குழுக்கள்",
    "Events": "நிகழ்வுகள்",
    "Gallery": "புகைப்படத் தொகுப்பு",
    "Contact": "தொடர்புக்கு",
    "OUR PARISH": "நமது பங்கு",
    "St. Antonys shrine Festival Events": "புனித அந்தோணியார் திருத்தலத் திருவிழா நிகழ்வுகள்",
    "Come together with our parish family for prayer, celebration and fellowship.":
        "செபம், கொண்டாட்டம் மற்றும் நல்லுறவுக்காக நமது பங்கு குடும்பத்துடன் ஒன்றிணைவோம்.",
    "DATE": "தேதி",
    "JUN": "ஜூன்",
    "Flag hoisting": "திருக்கொடியேற்றம்",
    "Novena Mass": "நவநாள் திருப்பலி",
    "St. Antony's Feast": "புனித அந்தோணியார் பெருவிழா",
    "Join our parish family as we come together in prayer and celebration.":
        "செபத்திலும் கொண்டாட்டத்திலும் நமது பங்கு குடும்பத்துடன் ஒன்றிணைவோம்.",
    "A time for our community to gather, pray together and grow in faith.":
        "ஒன்றுகூடி செபித்து விசுவாசத்தில் வளர்வதற்கான நேரம்.",
    "Community": "சமூகம்",
    "A joyful opportunity to meet, share and celebrate together as one parish family.":
        "ஒரே பங்கு குடும்பமாகச் சந்தித்து, பகிர்ந்து, மகிழ்ச்சியுடன் கொண்டாடும் வாய்ப்பு.",
    "TOGETHER IN FAITH": "விசுவாசத்தில் ஒன்றிணைவோம்",
    "A parish is more": "ஒரு பங்கு என்பது",
    "than a place.": "இடத்தை விட மேலானது.",
    "OUR COMMUNITY": "நமது சமூகம்",
    "We celebrate": "நாம் ஒன்றாக",
    "together.": "கொண்டாடுகிறோம்.",
    "Parish events give us opportunities to meet one another, strengthen our relationships and celebrate our faith.":
        "பங்கு நிகழ்வுகள் ஒருவரையொருவர் சந்திக்கவும், உறவுகளை வலுப்படுத்தவும், விசுவாசத்தைக் கொண்டாடவும் வாய்ப்பளிக்கின்றன.",
    "Every gathering is a chance to grow closer to God and to one another as one family in Christ.":
        "ஒவ்வொரு ஒன்றுகூடலும் கிறிஸ்துவில் ஒரே குடும்பமாக இறைவனிடமும் ஒருவருக்கொருவரும் நெருங்குவதற்கான வாய்ப்பாகும்.",
    "PARISH ACTIVITIES": "பங்கு நடவடிக்கைகள்",
    "Something for Everyone": "அனைவருக்கும் ஏற்ற வாய்ப்புகள்",
    "Our parish life includes opportunities for prayer, fellowship, learning and service.":
        "நமது பங்கு வாழ்வில் செபம், நல்லுறவு, கற்றல் மற்றும் சேவைக்கான வாய்ப்புகள் உள்ளன.",
    "Prayer": "செபம்",
    "Come together in prayer and strengthen our relationship with God.":
        "ஒன்றிணைந்து செபித்து இறைவனுடனான உறவை வலுப்படுத்துவோம்.",
    "Fellowship": "நல்லுறவு",
    "Build friendships and share joyful moments with our parish family.":
        "நட்பை வளர்த்து நமது பங்கு குடும்பத்துடன் மகிழ்ச்சியான தருணங்களைப் பகிர்வோம்.",
    "Take part in activities that bring our parish community together.":
        "நமது பங்கு சமூகத்தை ஒன்றிணைக்கும் செயல்பாடுகளில் பங்கேற்போம்.",
    "“How good and pleasant it is when God's people live together in unity!”":
        "“இறை மக்கள் ஒற்றுமையுடன் வாழ்வது எவ்வளவு நன்று, எவ்வளவு இனிமையானது!”",
    "— Psalm 133:1": "— திருப்பாடல் 133:1",
    "YOU ARE WELCOME HERE": "உங்களை அன்புடன் வரவேற்கிறோம்",
    "Come and celebrate": "எங்களுடன் இணைந்து",
    "with us.": "கொண்டாட வாருங்கள்.",
    "Join our parish family and be part of the life and celebrations of St. Antony's Shrine.":
        "நமது பங்கு குடும்பத்துடன் இணைந்து புனித அந்தோணியார் திருத்தலத்தின் வாழ்விலும் கொண்டாட்டங்களிலும் பங்கேற்கவும்.",
    "St. Antony's Shrine": "புனித அந்தோணியார் திருத்தலம்"
};

// Match service names separately so the schedule stays in events.html.
const services = {
    "first mass": "முதல் திருப்பலி",
    "holy mass & flag hoisting": "திருப்பலியும் திருக்கொடியேற்றமும்",
    "holy mass": "திருப்பலி",
    "vespers": "திருவிழா மாலை செபம்",
    "feast mass": "திருவிழாத் திருப்பலி",
    "feast special mass": "திருவிழா சிறப்புத் திருப்பலி",
    "rosary": "செபமாலை",
    "benediction": "ஆசீர்வாதம்",
    "prayer": "செபம்",
    "eucharistic blessing": "நற்கருணை ஆசீர்"
};

function translateSchedule(text) {
    const parts = text.split(/\s*[-–—]\s*(?=\d)/);
    if (parts.length !== 2) return text;

    const names = parts[0].split(/\s*,\s*/).map(name => {
        const key = name.toLowerCase().replace("eucaristic", "eucharistic");
        return services[key] || name;
    });

    const times = parts[1].replace(/\s*&\s*/g, " மற்றும் ")
        .replace(/\b(\d{1,2}):(\d{2})\s*(AM|PM)\b/gi, (_, hour, minutes, period) => {
            const h = Number(hour) % 12 + (period.toUpperCase() === "PM" ? 12 : 0);
            let label;
            if (h === 0 && minutes === "00") label = "நள்ளிரவு";
            else if (h < 4 || h >= 19) label = "இரவு";
            else if (h < 6) label = "அதிகாலை";
            else if (h < 12) label = "காலை";
            else if (h === 12 && minutes === "00") label = "நண்பகல்";
            else if (h < 16) label = "பிற்பகல்";
            else label = "மாலை";
            return label + " " + hour + ":" + minutes + " மணி";
        });

    return names.join(", ") + " – " + times;
}

// Keep line breaks, icons and the original English wording intact.
const texts = [];
const walker = document.createTreeWalker(document.querySelector(".page-content"), NodeFilter.SHOW_TEXT);
for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const english = node.nodeValue;
    const key = english.replace(/\s+/g, " ").trim();
    if (!key || node.parentElement.closest(".language-switch")) continue;
    const tamil = node.parentElement.matches(".event-content h3")
        ? translateSchedule(key)
        : translations[key];
    if (typeof tamil === "string") texts.push({ node, english, tamil });
}

const englishTitle = document.title;
const navigation = document.querySelector(".main-navigation nav");
const buttons = {
    en: document.getElementById("englishBtn"),
    ta: document.getElementById("tamilBtn")
};

function setLanguage(language) {
    const isTamil = language === "ta";
    document.documentElement.lang = language;
    document.title = isTamil ? "திருவிழா மற்றும் நிகழ்வுகள் | தூத்துக்குடி மார்க்கெட் அந்தோணியார் திருத்தலம்" : englishTitle;
    navigation.setAttribute("aria-label", isTamil ? "முதன்மை வழிசெலுத்தல்" : "Main navigation");

    for (const { node, english, tamil } of texts) {
        node.nodeValue = isTamil ? tamil : english;
    }

    for (const [code, button] of Object.entries(buttons)) {
        button.classList.toggle("active", code === language);
        button.setAttribute("aria-pressed", String(code === language));
    }

    const year = new Date().getFullYear();
    document.querySelector(".copyright").textContent = isTamil
        ? "© " + year + " புனித அந்தோணியார் திருத்தலம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை."
        : originalCopyright;
}

for (const [code, button] of Object.entries(buttons)) {
    button.addEventListener("click", () => {
        setLanguage(code);
        try {
            localStorage.setItem("churchLanguage", code);
        } catch {
            // The current page still works when storage is unavailable.
        }
    });
}

let savedLanguage = "en";
try {
    if (localStorage.getItem("churchLanguage") === "ta") savedLanguage = "ta";
} catch {
    // Use English when browser storage is unavailable.
}
setLanguage(savedLanguage);
