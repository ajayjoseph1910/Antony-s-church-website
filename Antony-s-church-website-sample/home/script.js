
document.addEventListener("DOMContentLoaded", function () {

    const englishBtn = document.getElementById("englishBtn");
    const tamilBtn = document.getElementById("tamilBtn");

    // ENGLISH CONTENT
    const english = {
        navHome: "Home",
        navAbout: "About",
        navMass: "Mass Timings",
        navMinistries: "Ministries",
        navEvents: "Events",
        navGallery: "Gallery",
        navContact: "Contact",

        logo: "St. Antony's Church",
        welcome: "WELCOME TO",
        heroTitle: "St. Antony's Church",
        heroSubtitle: "A Home for Prayer, A Family in Christ",
        heroText: "United in faith, hope and love, following the example of St. Antony and serving God and one another.",
        joinMass: "Join Us for Mass",
        learnMore: "Learn More",

        quickMass: "Mass Timings",
        quickMassText: "Sunday & Weekday Masses",
        confession: "Confession",
        confessionText: "Every Saturday",
        prayer: "Prayer Requests",
        prayerText: "Let us pray for you",
        community: "Our Community",
        communityText: "A family in Christ",

        aboutLabel: "ABOUT US",
        aboutHeading: "St. Antony's Church",
        aboutText: "St. Antony's Church is a place of worship, prayer and community. We come together as one family to grow in faith and live the Gospel in our daily lives.",
        ourStory: "Our Story →",

        joinUs: "JOIN US",
        massHeading: "Mass Timings",
        massText: "Come together with our parish family for prayer and celebration.",
        sundayMass: "Sunday Mass",
        weekdayMass: "Weekday Mass",
        weekdays: "Monday – Saturday",
        viewMass: "View Full Mass Timings →",

        eventsLabel: "UPCOMING EVENTS",
        eventsHeading: "Be Part of Our Journey",
        event1: "St. Antony Feast",
        event2: "Youth Fellowship",
        event3: "Bible Study",
        event4: "Bible Study",
        eventPlace1: "Church Premises",
        eventPlace2: "Parish Hall",
        eventPlace3: "Church Hall",
        eventPlace4: "Church Hall",
        viewEvents: "View all events →",

        ministriesLabel: "OUR MINISTRIES",
        ministriesHeading: "Serving Together",
        ministry1: "parish council",
        ministry2: "Parish priest",
        ministry3: "anbiyangal",
        ministry4: "Groups of Devotees",
        viewAllMinistries: "View All Ministries →",

        verse: "“For I know the plans I have for you,”",
        verseRef: "— Jeremiah 29:11",

        galleryLabel: "OUR GALLERY",
        galleryHeading: "Moments of Faith",
        viewGallery: "View all →",

        footerChurch: "St. Antony's Church",
        footerTag: "Faith • Hope • Love",
        quickLinks: "Quick Links",
        footerContact: "Contact",
        location: "📍 St. Antony's Church",
        copyright: "All Rights Reserved.",
        announcementHeading: "Sunday Announcements",
announcementSubtitle: "Important updates, events and messages from our parish family.",
    };


    // TAMIL CONTENT
    const tamil = {
        navHome: "முகப்பு",
        navAbout: "எங்களைப் பற்றி",
        navMass: "திருப்பலி நேரங்கள்",
        navMinistries: "திருச்சபை பணிகள்",
        navEvents: "நிகழ்வுகள்",
        navGallery: "புகைப்படங்கள்",
        navContact: "தொடர்பு",

        logo: "புனித அந்தோணியார் திருச்சபை",
        welcome: "அன்புடன் வரவேற்கிறோம்",
        heroTitle: "புனித அந்தோணியார் திருச்சபை",
        heroSubtitle: "ஜெபத்திற்கான இல்லம், கிறிஸ்துவில் ஒரு குடும்பம்",
        heroText: "விசுவாசம், நம்பிக்கை மற்றும் அன்பில் ஒன்றிணைந்து, புனித அந்தோணியாரின் முன்மாதிரியைப் பின்பற்றி இறைவனுக்கும் ஒருவருக்கொருவர் சேவை செய்வோம்.",
        joinMass: "திருப்பலியில் கலந்து கொள்ளுங்கள்",
        learnMore: "மேலும் அறிய",

        quickMass: "திருப்பலி நேரங்கள்",
        quickMassText: "ஞாயிறு மற்றும் வார நாட்களில் திருப்பலி",
        confession: "பாவ அறிக்கை",
        confessionText: "ஒவ்வொரு சனிக்கிழமையும்",
        prayer: "ஜெப வேண்டுதல்கள்",
        prayerText: "உங்களுக்காக ஜெபிப்போம்",
        community: "நமது சமூகம்",
        communityText: "கிறிஸ்துவில் ஒரு குடும்பம்",

        aboutLabel: "எங்களைப் பற்றி",
        aboutHeading: "புனித அந்தோணியார் திருச்சபை",
        aboutText: "புனித அந்தோணியார் திருச்சபை வழிபாடு, ஜெபம் மற்றும் சமூக ஒற்றுமைக்கான இடமாகும். ஒரே குடும்பமாக ஒன்றிணைந்து விசுவாசத்தில் வளர்ந்து, நமது அன்றாட வாழ்க்கையில் நற்செய்தியை வாழ்கிறோம்.",
        ourStory: "எங்கள் வரலாறு →",

        joinUs: "எங்களுடன் இணையுங்கள்",
        massHeading: "திருப்பலி நேரங்கள்",
        massText: "ஜெபத்திலும் இறைவழிபாட்டிலும் நமது பங்குக் குடும்பத்துடன் ஒன்றிணைவோம்.",
        sundayMass: "ஞாயிறு திருப்பலி",
        weekdayMass: "வாரநாள் திருப்பலி",
        weekdays: "திங்கள் – சனிக்கிழமை",
        viewMass: "முழு திருப்பலி நேரங்களைக் காண →",

        eventsLabel: "வரவிருக்கும் நிகழ்வுகள்",
        eventsHeading: "எங்கள் பயணத்தில் இணைந்திடுங்கள்",
        event1: "புனித அந்தோணியார் திருவிழா",
        event2: "இளைஞர் சந்திப்பு",
        event3: "விவிலியப் படிப்பு",
        event4: "விவிலியப் படிப்பு",
        eventPlace1: "திருச்சபை வளாகம்",
        eventPlace2: "பங்குக் கூடம்",
        eventPlace3: "திருச்சபை மண்டபம்",
        eventPlace4: "திருச்சபை மண்டபம்",
        viewEvents: "அனைத்து நிகழ்வுகளையும் காண →",

        ministriesLabel: "எங்கள் திருச்சபை பணிகள்",
        ministriesHeading: "ஒன்றிணைந்து சேவை செய்வோம்",
        ministry1: "பங்குப் பேரவை",
        ministry2: "பங்குத்தந்தை",
        ministry3: "அன்பியங்கள்",
        ministry4: "பக்த சபைகள்",
        viewAllMinistries: "அனைத்து பணிகளையும் காண்க →",

        verse: "“நான் உங்களுக்காக வைத்திருக்கும் திட்டங்களை அறிவேன்,”",
        verseRef: "— எரேமியா 29:11",

        galleryLabel: "எங்கள் புகைப்படங்கள்",
        galleryHeading: "விசுவாசத்தின் தருணங்கள்",
        viewGallery: "அனைத்தையும் காண →",

        footerChurch: "St. Antony's Church",
        footerTag: "விசுவாசம் • நம்பிக்கை • அன்பு",
        quickLinks: "விரைவு இணைப்புகள்",
        footerContact: "தொடர்பு",
        location: "📍 புனித அந்தோணியார் திருச்சபை",
        copyright: "All Rights Reserved.",
        announcementHeading: "ஞாயிறு அறிவிப்புகள்",
announcementSubtitle: "நமது பங்கின் முக்கிய அறிவிப்புகள், நிகழ்வுகள் மற்றும் செய்திகள்.",
    };


    // CHANGE LANGUAGE
    function changeLanguage(language) {

        const content = language === "ta" ? tamil : english;

        document.documentElement.lang = language;

        // Update all translated text
        document.querySelectorAll("[data-key]").forEach(function (element) {
            const key = element.getAttribute("data-key");

            if (content[key] !== undefined) {
                element.textContent = content[key];
            }
        });

        // Update church logo
        document.querySelector(".logo span").textContent = content.logo;

        // Update language button colours
        englishBtn.classList.toggle("active", language === "en");
        tamilBtn.classList.toggle("active", language === "ta");

        englishBtn.setAttribute("aria-pressed", language === "en");
        tamilBtn.setAttribute("aria-pressed", language === "ta");

        // Update copyright
        const copyright = document.querySelector(".copyright");

        if (copyright) {
            copyright.textContent =
                "© " + new Date().getFullYear() +
                " " + content.footerChurch + ". " +
                content.copyright;
        }

        // Save language choice across pages
        localStorage.setItem("churchLanguage", language);

        // Update browser tab title
        document.title = language === "ta"
            ? "புனித அந்தோணியார் திருச்சபை"
            : "St. Antony's Church";
    }


    englishBtn.addEventListener("click", function () {
        changeLanguage("en");
    });

    tamilBtn.addEventListener("click", function () {
        changeLanguage("ta");
    });


    // RESTORE PREVIOUSLY SELECTED LANGUAGE
    const savedLanguage = localStorage.getItem("churchLanguage") || "en";
    changeLanguage(savedLanguage);


    // ACTIVE NAVIGATION LINK
    function updateActiveLink() {

        const currentPage =
            window.location.pathname.split("/").pop() || "index.html";

        document.querySelectorAll("header nav > a").forEach(function (link) {

            link.classList.remove("active");

            const href = link.getAttribute("href");

            if (href === "#contact") {
                if (window.location.hash === "#contact") {
                    link.classList.add("active");
                }
                return;
            }

            if (href && !href.startsWith("#")) {
                const targetPage = href.split("/").pop();

                if (
                    targetPage === currentPage &&
                    !window.location.hash
                ) {
                    link.classList.add("active");
                }
            }
        });
    }

    updateActiveLink();

    window.addEventListener("hashchange", updateActiveLink);


    // GALLERY IMAGE LIGHTBOX
  // GALLERY IMAGE LIGHTBOX
document.querySelectorAll(".gallery-container img").forEach(function (image) {

    image.addEventListener("click", function () {

        const overlay = document.createElement("div");

        // Apply styles directly so CSS errors cannot hide the overlay
        Object.assign(overlay.style, {
            position: "fixed",
            inset: "0",
            zIndex: "2147483647",
            background: "rgba(0, 0, 0, 0.94)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "15px",
            boxSizing: "border-box"
        });

        const largeImage = new Image();

        largeImage.src = image.currentSrc || image.src;
        largeImage.alt = image.alt;

        Object.assign(largeImage.style, {
            maxWidth: "100%",
            maxHeight: "100%",
            width: "auto",
            height: "auto",
            objectFit: "contain",
            display: "block"
        });

        overlay.appendChild(largeImage);
        // Return arrow button
const backButton = document.createElement("button");
backButton.innerHTML = "&#8592;";
backButton.setAttribute("aria-label", "Return to gallery");

Object.assign(backButton.style, {
    position: "absolute",
    top: "20px",
    left: "20px",
    width: "48px",
    height: "48px",
    border:"None",
    background: "rgba(6, 25, 35, 0.18)",
    color: "#f9f9f9",
    fontSize: "30px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "10"
});

backButton.addEventListener("click", function (event) {
    event.stopPropagation();
    overlay.remove();
});

overlay.appendChild(backButton);
        document.body.appendChild(overlay);

        // Tap outside the image to close
        overlay.addEventListener("click", function () {
            overlay.remove();
        });

        // Tapping the image itself should not close it
        largeImage.addEventListener("click", function (event) {
            event.stopPropagation();
        });

    });

});

});


/* =========================================
   SUNDAY ANNOUNCEMENTS
========================================= */

/*
    FUTURE STRUCTURE:

    Admin Panel
        ↓
    Backend API
        ↓
    Database
        ↓
    Church Homepage

    For now, sample data is used.
    Later, loadAnnouncements() will fetch
    announcements from the backend API.
*/

const sampleAnnouncements = [

    {
        id: 1,

        title: {
            en: "Parish Feast Celebration",
            ta: "பங்கு திருவிழா"
        },

        description: {
            en: "All parishioners are invited to participate in our upcoming parish feast celebrations.",
            ta: "வரவிருக்கும் பங்கு திருவிழாவில் அனைத்து பங்கு மக்களும் கலந்து கொள்ள அன்புடன் அழைக்கப்படுகிறார்கள்."
        },

        order: 1
    },

    {
        id: 2,

        title: {
            en: "Youth Fellowship Meeting",
            ta: "இளைஞர் இயக்கக் கூட்டம்"
        },

        description: {
            en: "All youth members are requested to attend the upcoming fellowship meeting.",
            ta: "அனைத்து இளைஞர்களும் வரவிருக்கும் கூட்டத்தில் கலந்து கொள்ளுமாறு கேட்டுக்கொள்ளப்படுகிறார்கள்."
        },

        order: 2
    },

    {
        id: 3,

        title: {
            en: "Special Prayer Gathering",
            ta: "சிறப்பு ஜெபக் கூட்டம்"
        },

        description: {
            en: "Join our parish community for a special time of prayer and spiritual reflection.",
            ta: "சிறப்பு ஜெபத்திலும் ஆன்மீகச் சிந்தனையிலும் பங்கேற்க எங்கள் பங்குச் சமூகத்துடன் இணையுங்கள்."
        },

        order: 3
    }

];


/* Render announcements */

function renderAnnouncements(announcements) {

    const list = document.getElementById("announcementList");

    if (!list) return;

    const language =
        document.documentElement.lang === "ta" ? "ta" : "en";

    list.replaceChildren();

    if (!announcements || announcements.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "announcement-empty";

        emptyMessage.textContent =
            language === "ta"
                ? "தற்போது அறிவிப்புகள் எதுவும் இல்லை."
                : "There are no announcements at the moment.";

        list.appendChild(emptyMessage);

        return;
    }

    announcements
        .slice()
        .sort((a, b) => a.order - b.order)
        .forEach((announcement, index) => {

            const item = document.createElement("article");
            item.className = "announcement-item";

            const number = document.createElement("div");
            number.className = "announcement-number";
            number.textContent = index + 1;

            const content = document.createElement("div");
            content.className = "announcement-content";

            const title = document.createElement("h3");
            title.textContent = announcement.title[language];

            const description = document.createElement("p");
            description.textContent =
                announcement.description[language];

            content.appendChild(title);
            content.appendChild(description);

            item.appendChild(number);
            item.appendChild(content);

            list.appendChild(item);

        });

}


/* Load announcements */

async function loadAnnouncements() {

    let announcements;

    try {

        /*
          FUTURE:
          Replace this URL with your actual backend API endpoint.
        */

        const response = await fetch("/api/announcements");

        if (!response.ok) {
            throw new Error("Announcement API unavailable");
        }

        announcements = await response.json();

    } catch (error) {

        // Temporary fallback until backend is developed.
        announcements = sampleAnnouncements;

    }

    renderAnnouncements(announcements);

}


/* Initial load */

document.addEventListener("DOMContentLoaded", () => {
    loadAnnouncements();
});


/* Re-render when language changes */

document.getElementById("englishBtn")?.addEventListener("click", () => {
    loadAnnouncements();
});

document.getElementById("tamilBtn")?.addEventListener("click", () => {
    loadAnnouncements();
});
