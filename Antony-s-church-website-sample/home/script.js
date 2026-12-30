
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

    logo: "St. Antony's Shrine",

    // Announcements
    announcementHeading: "Sunday Announcements",
    announcementEmpty: "There are no announcements at the moment.",
    announcementSubtitle: "Important updates, events and messages from our parish family.",

    // About
    aboutLabel: "ABOUT US",
    aboutHeading: "St. Antony's Shrine, Thoothukudi",
    aboutText: "Our Catholic parish in Shanmugapuram, Thoothukudi (Tuticorin), is known locally as Market Anthoniyar. Join us for Holy Mass on Anthoniyar Kovil Lane or celebrate the feast of St. Antony of Padua with us on 13 June.",
    ourStory: "Our Story →",

    // Mass Timings
    joinUs: "JOIN US",
    massHeading: "Mass Timings",
    massText: "Come together with our parish family for prayer and celebration.",
    sundayMass: "Sunday Mass",
    weekdayMass: "Weekday Mass",
    weekdays: "Monday – Saturday",
    tuesday: "Tuesday",
    TUESDAYS: "Tuesday Mass",
    viewMass: "View Full Mass Timings →",
    firstthursday:"First Thursday: 6:30 PM-aaradhanai",
    // Events
    eventsLabel: "UPCOMING EVENTS",
    eventsHeading: "Be Part of Our Journey",
    event1: "Holy Flag Hoisting",
    event2: "Novena Mass",
    event3: "St. Antony's Feast",
    event4: "Flag Lowering",
    eventPlace1: "Shrine Premises",
    eventPlace2: "Shrine Premises",
    eventPlace3: "Shrine Premises",
    eventPlace4: "Shrine Premises",
    viewEvents: "View All Events →",

    // Ministries
    ministriesLabel: "OUR MINISTRIES",
    ministriesHeading: "Serving Together",
    ministry1: "Parish Council",
    ministry2: "Parish Priest",
    ministry3: "Anbiyangal",
    ministry4: "Groups of Devotees",
    viewAllMinistries: "View All Ministries →",

    // Bible Verse
    verse: "Ask, and it shall be given to you. Seek, and you shall find. Knock, and it shall be opened to you.",
    verseRef: "— Matthew 7:7",

    // Gallery
    galleryLabel: "OUR GALLERY",
    galleryHeading: "Moments of Faith",
    viewGallery: "View All →",

    // Footer
    footerChurch: "St. Antony's Shrine",
    footerTag: "hope • Pray • good happens",
    quickLinks: "Quick Links",
    footerContact: "Contact",
    location: "📍 St. Antony's Shrine",
    copyright: "All Rights Reserved."
};


// TAMIL CONTENT
const tamil = {
    navHome: "முகப்பு",
    navAbout: "எங்களைப் பற்றி",
    navMass: "திருப்பலி நேரங்கள்",
    navMinistries: "பங்குப் பணிகள்",
    navEvents: "நிகழ்வுகள்",
    navGallery: "புகைப்படத் தொகுப்பு",
    navContact: "தொடர்பு",

    logo: "புனித அந்தோணியார் திருத்தலம்",

    // Announcements
    announcementHeading: "ஞாயிறு அறிவிப்புகள்",
    announcementEmpty: "தற்போது அறிவிப்புகள் எதுவும் இல்லை.",
    announcementSubtitle: "நமது பங்கின் முக்கிய அறிவிப்புகள், நிகழ்வுகள் மற்றும் செய்திகள்.",

    // About
    aboutLabel: "எங்களைப் பற்றி",
    aboutHeading: "தூத்துக்குடி புனித அந்தோணியார் திருத்தலம்",
    aboutText: "தூத்துக்குடி சண்முகபுரத்தில் உள்ள நமது புனித அந்தோணியார் ஆலயம், மார்க்கெட் அந்தோணியார் திருத்தலம் என்று அழைக்கப்படுகிறது. தினமும் திருப்பலியிலும், ஆண்டுதோறும் ஜூன் 13 அன்று பதுவை புனித அந்தோணியாரின் திருவிழாவிலும் பங்கேற்க உங்களை அன்புடன் அழைக்கிறோம்.",
    ourStory: "எங்கள் வரலாறு →",

    // Mass Timings
    joinUs: "எங்களுடன் இணையுங்கள்",
    massHeading: "திருப்பலி நேரங்கள்",
    massText: "ஜெபத்திலும் இறைவழிபாட்டிலும் பங்கேற்க நமது பங்குக் குடும்பத்துடன் இணையுங்கள்.",
    sundayMass: "ஞாயிற்றுக்கிழமை திருப்பலி",
    weekdayMass: "வாரநாள் திருப்பலி",
    weekdays: "திங்கள் முதல் சனிக்கிழமை வரை",
    tuesday: "செவ்வாய்க்கிழமை",
    TUESDAYS: "செவ்வாய்க்கிழமை திருப்பலி",
    viewMass: "முழுமையான திருப்பலி நேரங்களைக் காண →",
    firstthursday:"முதல் வியாழக்கிழமை: 6:30 PM-ஆராதனை",

    // Events
    eventsLabel: "வரவிருக்கும் நிகழ்வுகள்",
    eventsHeading: "நமது ஆன்மிகப் பயணத்தில் இணைந்திடுங்கள்",
    event1: "திருக்கொடியேற்றம்",
    event2: "நவநாள் திருப்பலி",
    event3: "புனித அந்தோணியார் பெருவிழா",
    event4: "திருக்கொடியிறக்கம்",
    eventPlace1: "திருத்தல வளாகம்",
    eventPlace2: "திருத்தல வளாகம்",
    eventPlace3: "திருத்தல வளாகம்",
    eventPlace4: "திருத்தல வளாகம்",
    viewEvents: "அனைத்து நிகழ்வுகளையும் காண →",

    // Ministries
    ministriesLabel: "எங்கள் பங்குப் பணிகள்",
    ministriesHeading: "ஒன்றிணைந்து சேவை செய்வோம்",
    ministry1: "பங்குப் பேரவை",
    ministry2: "பங்குத்தந்தை",
    ministry3: "அன்பியங்கள்",
    ministry4: "பக்தர் குழுக்கள்",
    viewAllMinistries: "அனைத்து பங்குப் பணிகளையும் காண →",

    // Bible Verse
    verse: "கேளுங்கள், உங்களுக்குக் கொடுக்கப்படும்; தேடுங்கள், கண்டடைவீர்கள்; தட்டுங்கள், உங்களுக்குத் திறக்கப்படும்.",
    verseRef: "— மத்தேயு 7:7",

    // Gallery
    galleryLabel: "எங்கள் புகைப்படத் தொகுப்பு",
    galleryHeading: "இறைநம்பிக்கையின் இனிய தருணங்கள்",
    viewGallery: "அனைத்தையும் காண →",

    // Footer
    footerChurch: "புனித அந்தோணியார் திருத்தலம்",
    footerTag: "நம்புங்கள் • ஜெபியுங்கள் • நல்லது நடக்கும்",
    quickLinks: "விரைவு இணைப்புகள்",  
    footerContact: "தொடர்பு",
    location: "📍 புனித அந்தோணியார் திருத்தலம்",
    copyright: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை."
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

        // Update Shrine logo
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
            ? "தூத்துக்குடி மார்க்கெட் அந்தோணியார் திருத்தலம்"
            : "St. Antony's Shrine, Thoothukudi | Market Anthoniyar";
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
