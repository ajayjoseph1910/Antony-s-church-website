const originalCopyright = document.querySelector(".copyright").textContent;

const ministryTranslations = {
    "St. Antony's Shrine": "புனித அந்தோணியார் திருத்தலம்",
    "📍 St. Antony's Shrine": "📍 புனித அந்தோணியார் திருத்தலம்",
    "Home": "முகப்பு",
    "About": "எங்களைப் பற்றி",
    "Mass Timings": "திருப்பலி நேரங்கள்",
    "Ministries": "பணிக்குழுக்கள்",
    "Events": "நிகழ்வுகள்",
    "Gallery": "புகைப்படத் தொகுப்பு",
    "Contact": "தொடர்புக்கு",

    "OUR MINISTRIES": "எங்கள் பணிக்குழுக்கள்",
    "Serving Together": "ஒன்றிணைந்து சேவை செய்வோம்",
    "Many gifts, one community": "பல திறன்கள், ஒரே சமூகம்",
    "Our ministries give everyone an opportunity to use their gifts in the service of God, the Shrine and one another.":
        "இறைவனுக்கும், திருத்தலத்திற்கும், ஒருவருக்கொருவரும் சேவை செய்வதற்காகத் தங்கள் திறமைகளைப் பயன்படுத்த எங்கள் பணிக்குழுக்கள் அனைவருக்கும் வாய்ப்பளிக்கின்றன.",

    "SERVING OUR PARISH": "நமது பங்கில் சேவை செய்வோம்",
    "Growing Together in Faith": "விசுவாசத்தில் ஒன்றாக வளர்வோம்",
    "Through our ministries, parishioners of every age can pray, learn, serve and grow together as one family in Christ.":
        "எங்கள் பணிக்குழுக்கள் மூலம், எல்லா வயதினரும் ஜெபிக்கவும், கற்கவும், சேவை செய்யவும், கிறிஸ்துவில் ஒரே குடும்பமாக ஒன்றாக வளரவும் முடியும்.",

       "Parish Council": "பங்குப் பேரவை",
    "The elected representatives who help the parish priest guide and manage the life of the parish.":
        "பங்குத்தந்தைக்குத் துணையாக பங்கின் வாழ்வை வழிநடத்தவும் நிர்வகிக்கவும் உதவும் தேர்ந்தெடுக்கப்பட்ட பிரதிநிதிகள்.",
    "MEMBERS": "உறுப்பினர்கள்",

    "Parish Priest": "பங்குத்தந்தை",
    "Fr. Babiston": "அருள்தந்தை பபிஸ்டன்",
    "Assistant Parish Priest": "உதவிப் பங்குத்தந்தை",
    "Fr. Anthony Chandra Vivek J.": "அருள்தந்தை அந்தோணி சந்திர விவேக் ஜே.",
    "Our Parish Priests": "நம் பங்கின் அருள்தந்தையர்கள்",
    "Our priests celebrate Holy Mass, proclaim the Gospel, hear confessions and bring Holy Communion to the sick.":
        "நம் அருள்தந்தையர்கள் திருப்பலி நிறைவேற்றுகிறார்கள், நற்செய்தியைப் பறைசாற்றுகிறார்கள், ஒப்புரவு அருள்சாதனத்தை வழங்குகிறார்கள், நோயுற்றோரைச் சந்தித்து அவர்களுக்குத் திருநற்கருணை வழங்குகிறார்கள்.",

    "Anbiyangal": "அன்பியங்கள்",
    "Small Christian communities formed by neighbouring families, who meet to pray, share and support one another.":
        "அருகிலுள்ள குடும்பங்கள் இணைந்து ஜெபிக்கவும், பகிரவும், ஒருவருக்கொருவர் துணை நிற்கவும் கூடும் சிறு கிறிஸ்தவ சமூகங்கள்.",
    "AREAS": "பகுதிகள்",

    "Groups of Devotees": "பக்த சபைகள்",
    "Prayer groups and associations that strengthen the faith and devotion of the parish.":
        "பங்கின் விசுவாசத்தையும் பக்தியையும் வலுப்படுத்தும் ஜெபக் குழுக்களும் சபைகளும்.",
    "GROUPS": "குழுக்கள்",

    "SERVING TOGETHER": "ஒன்றிணைந்து சேவை செய்வோம்",
    "Everyone has a place": "ஒவ்வொருவருக்கும் ஓர் இடம் உண்டு",
    "in God's family.": "இறைவனின் குடும்பத்தில்.",
    "ONE COMMUNITY": "ஒரே சமூகம்",
    "Many gifts,": "பல திறன்கள்,",
    "one mission.": "ஒரே பணி.",
    "The life of our parish is strengthened when each person shares their time, talents and gifts.":
        "ஒவ்வொருவரும் தங்கள் நேரம், திறமைகள் மற்றும் கொடைகளைப் பகிரும்போது நமது பங்கின் வாழ்க்கை வலுப்பெறுகிறது.",
    "Whether through prayer, music, teaching, youth activities, service or liturgy, every ministry helps us build a stronger community of faith.":
        "ஜெபம், இசை, கற்பித்தல், இளைஞர் செயல்பாடுகள், சேவை அல்லது வழிபாடு ஆகியவற்றின் மூலம் ஒவ்வொரு பணிக்குழுவும் வலுவான விசுவாசச் சமூகத்தை உருவாக்க உதவுகிறது.",

    "GET INVOLVED": "பங்கேற்போம்",
    "Find Your Place": "உங்களுக்கான இடத்தைக் கண்டறியுங்கள்",
    "There are many ways to take part in the life and mission of our parish.":
        "நமது பங்கின் வாழ்க்கையிலும் பணியிலும் பங்கேற்கப் பல வழிகள் உள்ளன.",

    "Pray": "ஜெபியுங்கள்",
    "Support the ministries of our parish through prayer and faith.":
        "ஜெபம் மற்றும் விசுவாசத்தின் மூலம் நமது பங்கின் பணிக்குழுக்களுக்கு ஆதரவளியுங்கள்.",

    "Participate": "பங்கேற்குங்கள்",
    "Take part in parish activities, gatherings and ministry programs.":
        "பங்கின் செயல்பாடுகள், ஒன்றுகூடல்கள் மற்றும் பணிக்குழு நிகழ்ச்சிகளில் பங்கேற்குங்கள்.",

    "Serve": "சேவை செய்யுங்கள்",
    "Share your gifts and time by serving God and the parish community.":
        "இறைவனுக்கும் பங்கு மக்களுக்கும் சேவை செய்வதன் மூலம் உங்கள் திறமைகளையும் நேரத்தையும் பகிருங்கள்.",

    "“Whatever you did for one of the least of these brothers and sisters of mine, you did for me.”":
        "“மிகச் சிறியவராகிய என் சகோதரர் சகோதரிகளுள் ஒருவருக்கு நீங்கள் செய்தபோதெல்லாம், எனக்கே செய்தீர்கள்.”",

    "YOU ARE WELCOME HERE": "உங்களுக்கு அன்பான வரவேற்பு",
    "Come and serve": "வாருங்கள், சேவை செய்வோம்",
    "with us.": "எங்களுடன்.",
    "Discover your gifts, meet your parish family and become part of the life of St. Antony's Shrine.":
        "உங்கள் திறமைகளைக் கண்டறிந்து, பங்குக் குடும்பத்தினரைச் சந்தித்து, புனித அந்தோணியார் திருத்தலப் பணிகளில் பங்கேற்க வாருங்கள்.",

       "Quick Links": "விரைவு இணைப்புகள்",
    "hope • Pray • good happens": "நம்புங்கள் • ஜெபியுங்கள் • நல்லது நடக்கும்"
};

const englishBtn = document.getElementById("englishBtn");
const tamilBtn = document.getElementById("tamilBtn");

/* Keep the original English text so users can switch back */
const originalText = new WeakMap();

function normalizeText(text) {
    return text.replace(/\s+/g, " ").trim();
}

function translatePage(language) {
    const walker = document.createTreeWalker(
        document.querySelector(".page-content"),
        NodeFilter.SHOW_TEXT
    );

    const textNodes = [];
    let node;

    while ((node = walker.nextNode())) {
        if (node.parentElement.closest(".language-switch, .directory-content, .published")) continue;
        if (!normalizeText(node.nodeValue)) continue;
        textNodes.push(node);
    }

    textNodes.forEach((textNode) => {
        if (!originalText.has(textNode)) {
            originalText.set(textNode, textNode.nodeValue);
        }

        const original = originalText.get(textNode);
        const key = normalizeText(original);

        if (language === "ta" && ministryTranslations[key]) {
            const leadingSpace = original.match(/^\s*/)?.[0] || "";
            const trailingSpace = original.match(/\s*$/)?.[0] || "";

            textNode.nodeValue =
                leadingSpace + ministryTranslations[key] + trailingSpace;
        } else {
            textNode.nodeValue = original;
        }
    });

    document.documentElement.lang = language;
    const year = new Date().getFullYear();
    document.querySelector(".copyright").textContent = language === "ta"
        ? `© ${year} புனித அந்தோணியார் திருத்தலம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.`
        : originalCopyright;

    englishBtn.classList.toggle("active", language === "en");
    tamilBtn.classList.toggle("active", language === "ta");

    try {
        localStorage.setItem("churchLanguage", language);
    } catch (error) {
        // Language switching still works if storage is unavailable.
    }
}

englishBtn.addEventListener("click", () => translatePage("en"));
tamilBtn.addEventListener("click", () => translatePage("ta"));

let savedLanguage = "en";

try {
    savedLanguage = localStorage.getItem("churchLanguage") || "en";
} catch (error) {
    savedLanguage = "en";
}

translatePage(savedLanguage === "ta" ? "ta" : "en");

// Index both languages so the same search works after switching languages.
const searchable = text => text.normalize("NFC").toLowerCase().replace(/[.·,’']/g, "").replace(/\s+/g, " ").trim();
const searchText = element => searchable(Array.from(element.querySelectorAll("span[lang]"),
    span => span.textContent).join(" "));

document.querySelectorAll(".directory-content").forEach(directory => {
    const input = directory.querySelector('input[type="search"]');
    const emptyMessage = directory.querySelector(".no-match");
    const groups = Array.from(directory.querySelectorAll(".zone"), zone => ({
        zone,
        heading: zone.matches(".society-list") ? "" : searchText(zone.querySelector("header")),
        entries: Array.from(zone.querySelectorAll("li"), row => ({
            row,
            number: row.querySelector(".society-number")?.textContent,
            text: searchText(row)
        }))
    }));

    function filterDirectory() {
        const terms = searchable(input.value).split(" ");
        for (const { zone, heading, entries } of groups) {
            for (const { row, number, text } of entries) {
                row.hidden = !terms.every(term =>
                    number === term || heading.includes(term) || text.includes(term)
                );
            }
            zone.hidden = entries.every(entry => entry.row.hidden);
        }
        emptyMessage.hidden = groups.some(group => !group.zone.hidden);
    }

    input.addEventListener("input", filterDirectory);
    filterDirectory();
});
