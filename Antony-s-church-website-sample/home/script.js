
document.addEventListener("DOMContentLoaded", function () {

    const englishBtn = document.getElementById("englishBtn");
    const tamilBtn = document.getElementById("tamilBtn");

   
    const translatePage = pageText("[data-key]");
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
    copyrightFull: "© " + new Date().getFullYear() + " புனித அந்தோணியார் திருத்தலம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை."
};

    // CHANGE LANGUAGE
    function changeLanguage(language) {

        document.documentElement.lang = language;
        translatePage(language, tamil, "தூத்துக்குடி மார்க்கெட் அந்தோணியார் திருத்தலம்");

        englishBtn.classList.toggle("active", language === "en");
        tamilBtn.classList.toggle("active", language === "ta");

        englishBtn.setAttribute("aria-pressed", language === "en");
        tamilBtn.setAttribute("aria-pressed", language === "ta");

        try { localStorage.setItem("churchLanguage", language); } catch { /* Storage disabled */ }
    }


    englishBtn.addEventListener("click", function () {
        changeLanguage("en");
    });

    tamilBtn.addEventListener("click", function () {
        changeLanguage("ta");
    });


    // RESTORE PREVIOUSLY SELECTED LANGUAGE
    let savedLanguage;
    try { savedLanguage = localStorage.getItem("churchLanguage"); } catch { /* Storage disabled */ }
    changeLanguage(savedLanguage === "ta" ? "ta" : "en");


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
