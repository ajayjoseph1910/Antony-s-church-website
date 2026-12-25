document.addEventListener("DOMContentLoaded", function () {

    const englishBtn = document.getElementById("englishBtn");
    const tamilBtn = document.getElementById("tamilBtn");

    const english = {
        navHome: "Home", navAbout: "About", navMass: "Mass Timings",
        navMinistries: "Ministries", navEvents: "Events",
        navGallery: "Gallery", navContact: "Contact",

        aboutLabel: "ABOUT US",
        aboutHeading: "Welcome to St. Antony's Church",
        aboutP1: "St. Antony's Church is a place of worship, prayer and community. For generations, our parish family has gathered here to celebrate the Eucharist, to pray together and to support one another in joy and in sorrow.",
        aboutP2: "Guided by the example of St. Antony, we strive to live the Gospel in our daily lives through humility, charity and service to those in need. Our doors are open to every person and every family who wishes to grow in faith, hope and love.",
        aboutP3: "Through our liturgies, ministries, youth groups and parish events, we continue to build a community where everyone is welcome and where faith is passed from one generation to the next.",

        historyLabel: "OUR HISTORY",
        historyHeading: "Our Church Through the Years",
        history1Title: "The Beginning",
        history1Text: "A few faithful families began gathering for prayer and the celebration of Mass in this village.",
        history2Title: "The First Church",
        history2Text: "With the generosity of the parishioners, the first church was built and dedicated to St. Antony.",
        history3Title: "Growing Together",
        history3Text: "The parish grew, new ministries and associations were formed, and the church was renovated.",
        history4Title: "Today",
        history4Text: "Today St. Antony's Church continues to be a home for prayer and a family in Christ.",

        verse: "“For I know the plans I have for you,”",
        verseRef: "— Jeremiah 29:11",

        addressLabel: "VISIT US",
        addressHeading: "Our Church Address",
        addressChurch: "St. Antony's Church",
        getDirections: "Get Directions →",

        footerChurch: "St. Antony's Church",
        footerTag: "Faith • Hope • Love",
        quickLinks: "Quick Links",
        footerContact: "Contact",
        copyright: "All Rights Reserved."
    };

    const tamil = {
        navHome: "முகப்பு", navAbout: "எங்களைப் பற்றி", navMass: "திருப்பலி நேரங்கள்",
        navMinistries: "திருச்சபை பணிகள்", navEvents: "நிகழ்வுகள்",
        navGallery: "புகைப்படங்கள்", navContact: "தொடர்பு",

        aboutLabel: "எங்களைப் பற்றி",
        aboutHeading: "புனித அந்தோணியார் திருச்சபைக்கு வரவேற்கிறோம்",
        aboutP1: "புனித அந்தோணியார் திருச்சபை வழிபாடு, ஜெபம் மற்றும் சமூக ஒற்றுமைக்கான இடமாகும். தலைமுறை தலைமுறையாக நமது பங்குக் குடும்பம் இங்கு ஒன்றுகூடி திருப்பலி கொண்டாடி, ஒன்றாக ஜெபித்து, மகிழ்ச்சியிலும் துயரத்திலும் ஒருவருக்கொருவர் துணை நிற்கிறது.",
        aboutP2: "புனித அந்தோணியாரின் முன்மாதிரியைப் பின்பற்றி, தாழ்ச்சி, இரக்கம் மற்றும் தேவையிலிருப்போருக்கான சேவையின் வழியாக நமது அன்றாட வாழ்வில் நற்செய்தியை வாழ முயல்கிறோம். விசுவாசம், நம்பிக்கை மற்றும் அன்பில் வளர விரும்பும் ஒவ்வொருவருக்கும் ஒவ்வொரு குடும்பத்திற்கும் எங்கள் கதவுகள் திறந்திருக்கின்றன.",
        aboutP3: "திருப்பலிகள், திருச்சபை பணிகள், இளைஞர் குழுக்கள் மற்றும் பங்கு நிகழ்வுகள் வழியாக, அனைவரும் வரவேற்கப்படும், விசுவாசம் ஒரு தலைமுறையிலிருந்து அடுத்த தலைமுறைக்குக் கடத்தப்படும் ஒரு சமூகத்தைத் தொடர்ந்து உருவாக்கி வருகிறோம்.",

        historyLabel: "எங்கள் வரலாறு",
        historyHeading: "ஆண்டுகள் தோறும் நமது ஆலயம்",
        history1Title: "தொடக்கம்",
        history1Text: "சில விசுவாசக் குடும்பங்கள் இந்த ஊரில் ஜெபத்திற்கும் திருப்பலிக்கும் ஒன்றுகூடத் தொடங்கினர்.",
        history2Title: "முதல் ஆலயம்",
        history2Text: "பங்கு மக்களின் தாராள உதவியால் முதல் ஆலயம் கட்டப்பட்டு புனித அந்தோணியாருக்கு அர்ப்பணிக்கப்பட்டது.",
        history3Title: "ஒன்றாக வளர்ந்தோம்",
        history3Text: "பங்கு வளர்ந்தது, புதிய பணிக்குழுக்களும் அமைப்புகளும் உருவாயின, ஆலயம் புதுப்பிக்கப்பட்டது.",
        history4Title: "இன்று",
        history4Text: "இன்றும் புனித அந்தோணியார் திருச்சபை ஜெபத்தின் இல்லமாகவும் கிறிஸ்துவில் ஒரு குடும்பமாகவும் திகழ்கிறது.",

        verse: "“நான் உங்களுக்காக வைத்திருக்கும் திட்டங்களை அறிவேன்,”",
        verseRef: "— எரேமியா 29:11",

        addressLabel: "எங்களை சந்திக்க",
        addressHeading: "எங்கள் ஆலய முகவரி",
        addressChurch: "புனித அந்தோணியார் திருச்சபை",
        getDirections: "வழிகாட்டுதல் பெற →",

        footerChurch: "புனித அந்தோணியார் திருச்சபை",
        footerTag: "விசுவாசம் • நம்பிக்கை • அன்பு",
        quickLinks: "விரைவு இணைப்புகள்",
        footerContact: "தொடர்பு",
        copyright: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை."
    };

    function changeLanguage(language) {
        const content = language === "ta" ? tamil : english;

        document.documentElement.lang = language;

        document.querySelectorAll("[data-key]").forEach(function (el) {
            const key = el.getAttribute("data-key");
            if (content[key] !== undefined) {
                el.textContent = content[key];
            }
        });

        const logo = document.querySelector(".logo span");
        if (logo) logo.textContent = content.footerChurch;

        englishBtn.classList.toggle("active", language === "en");
        tamilBtn.classList.toggle("active", language === "ta");

        const copyright = document.querySelector(".copyright");
        if (copyright) {
            copyright.textContent =
                "© " + new Date().getFullYear() + " " +
                content.footerChurch + ". " + content.copyright;
        }

        document.title = language === "ta"
            ? "எங்களைப் பற்றி | புனித அந்தோணியார் திருச்சபை"
            : "About | St. Antony's Church";

        localStorage.setItem("churchLanguage", language);
    }

    englishBtn.addEventListener("click", function () { changeLanguage("en"); });
    tamilBtn.addEventListener("click", function () { changeLanguage("ta"); });

    changeLanguage(localStorage.getItem("churchLanguage") || "en");
});