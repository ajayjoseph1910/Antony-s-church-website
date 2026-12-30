document.addEventListener("DOMContentLoaded", function () {

    const englishBtn = document.getElementById("englishBtn");
    const tamilBtn = document.getElementById("tamilBtn");

    const english = {
        navHome: "Home", navAbout: "About", navMass: "Mass Timings",
        navMinistries: "Ministries", navEvents: "Events",
        navGallery: "Gallery", navContact: "Contact",

        aboutLabel: "ABOUT US",
        aboutHeading: "Welcome to St. Antony's Shrine",
        aboutP1: "The story of St. Antony’s Shrine in Thoothukudi begins around 1788. Ayyakannu, a retired soldier, built a small thatched chapel and brought a statue of St. Antony of Padua from Palayamkottai to place inside it.",
        aboutP2: "On 13 June each year, Hindu, Catholic and Church of South India families celebrated St. Antony’s feast together. The parish history remembers neighbours sharing the cost of the feast and visitors coming from other towns to see the procession and fireworks.",
        aboutP3: "On 17 January 1962, Bishop Thomas Fernando blessed the foundation stone for a larger Shrine. On 3 September that year, St. Antony’s became a separate parish with Fr. M. G. Prakash as its first parish priest.",
        address: "R522+W89, Anthoniyar Kovil Lane, Shanmugapuram, Thoothukudi, Tamil Nadu 628001",
        prev: "Previous",
        next: "Next",
        pdf: "Open original PDF (Tamil) ↗",
        bookTitle: "St. Antony’s Shrine",
        town: "Thoothukudi",
        guide: "Read the original Tamil booklet. Use the arrows or swipe to turn pages.",
        jump: "Go to page",
        historyLink: "Shrine history",
        photos: "Early photographs",

        historyLabel: "OUR HISTORY",
        historyHeading: "Our Shrine Through the Years",

        verse: "“For I know the plans I have for you,”",
        verseRef: "— Jeremiah 29:11",

        addressLabel: "VISIT US",
        addressHeading: "Our Shrine Address",
        addressChurch: "St. Antony's Shrine",
        getDirections: "Get Directions →",

        footerChurch: "St. Antony's Shrine",
        footerTag: "hope • Pray • good happens",
        quickLinks: "Quick Links",
        footerContact: "Contact",
        copyright: "All Rights Reserved."
    };

    const tamil = {
        navHome: "முகப்பு", navAbout: "எங்களைப் பற்றி", navMass: "திருப்பலி நேரங்கள்",
        navMinistries: "திருச்சபை பணிகள்", navEvents: "நிகழ்வுகள்",
        navGallery: "புகைப்படங்கள்", navContact: "தொடர்பு",

        aboutLabel: "எங்களைப் பற்றி",
        aboutHeading: "புனித அந்தோணியார் திருத்தலத்திற்கு வரவேற்கிறோம்",
        aboutP1: "தூத்துக்குடி புனித அந்தோணியார் திருத்தலத்தின் வரலாறு சுமார் 1788ஆம் ஆண்டில் தொடங்குகிறது. படைப்பணியிலிருந்து ஓய்வு பெற்ற திரு. அய்யாக்கண்ணு ஒரு சிறிய குடிசைக் கோவிலைக் கட்டினார். பாளையங்கோட்டையிலிருந்து பதுவை புனித அந்தோணியாரின் திருவுருவச் சிலையைக் கொண்டு வந்து அங்கு வைத்தார்.",
        aboutP2: "ஆண்டுதோறும் ஜூன் 13 அன்று இந்து, கத்தோலிக்க மற்றும் தென்னிந்தியத் திருச்சபை (சி.எஸ்.ஐ.) குடும்பங்கள் ஒன்றிணைந்து புனித அந்தோணியாரின் திருவிழாவைக் கொண்டாடினர். ஊர் மக்கள் திருவிழாச் செலவைப் பகிர்ந்து கொண்டதையும், சப்பரப் பவனியையும் வாணவேடிக்கையையும் காண வெளியூர்களிலிருந்து மக்கள் வந்ததையும் பங்கு வரலாறு பதிவு செய்கிறது.",
        aboutP3: "1962ஆம் ஆண்டு ஜனவரி 17 அன்று பெரிய திருத்தலம் கட்டுவதற்கான அடிக்கல்லை ஆயர் தாமஸ் பர்னாந்து அவர்கள் மந்திரித்தார். அதே ஆண்டு செப்டம்பர் 3 அன்று புனித அந்தோணியார் திருத்தலம் தனிப்பங்காக உருவானது. அருள்தந்தை எம். ஜி. பிரகாஷ் அவர்கள் முதல் பங்குத்தந்தையாகப் பொறுப்பேற்றார்.",
        address: "R522+W89, அந்தோணியார் கோவில் சந்து, சண்முகபுரம், தூத்துக்குடி, தமிழ்நாடு 628001",
        prev: "முந்தைய",
        next: "அடுத்த",
        pdf: "தமிழ் நூலை PDF வடிவில் திறக்கவும் ↗",
        bookTitle: "புனித அந்தோணியார் திருத்தலம்",
        town: "தூத்துக்குடி",
        guide: "தமிழ் நூலின் பக்கங்களைத் திருப்ப அம்புக்குறிகளை அழுத்தவும் அல்லது விரலால் பக்கவாட்டில் நகர்த்தவும்.",
        jump: "பக்கம்",
        historyLink: "திருத்தல வரலாறு",
        photos: "தொடக்க காலப் புகைப்படங்கள்",

        historyLabel: "எங்கள் வரலாறு",
        historyHeading: "ஆண்டுகள் தோறும் நமது திருத்தலம்",

        verse: "“நான் உங்களுக்காக வைத்திருக்கும் திட்டங்களை அறிவேன்,”",
        verseRef: "— எரேமியா 29:11",

        addressLabel: "எங்களை சந்திக்க",
        addressHeading: "எங்கள் திருத்தல முகவரி",
        addressChurch: "புனித அந்தோணியார் திருத்தலம்",
        getDirections: "வழிகாட்டுதல் பெற →",

        footerChurch: "புனித அந்தோணியார் திருத்தலம்",
        footerTag: "நம்புங்கள் • ஜெபியுங்கள் • நல்லது நடக்கும்",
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
            ? "திருத்தல வரலாறு | தூத்துக்குடி மார்க்கெட் அந்தோணியார்"
            : "Shrine History | Market Anthoniyar, Thoothukudi";

        englishBtn.setAttribute("aria-pressed", language === "en");
        tamilBtn.setAttribute("aria-pressed", language === "ta");
        renderBook();
        try { localStorage.setItem("churchLanguage", language); } catch { /* Storage disabled */ }
    }

    englishBtn.addEventListener("click", function () { changeLanguage("en"); });
    tamilBtn.addEventListener("click", function () { changeLanguage("ta"); });

    const reader = document.querySelector(".reader");
    const book = reader.querySelector(".book");
    const picker = reader.querySelector("#page");
    const prev = reader.querySelector("#prev");
    const next = reader.querySelector("#next");
    const wide = matchMedia("(min-width: 801px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const last = 59;
    let current = 1;
    let startTouch = null;

    for (let n = 1; n <= last; n++) picker.add(new Option(n + " / " + last, n));

    function renderBook(direction = 0) {
        const words = document.documentElement.lang === "ta" ? tamil : english;
        const first = wide.matches ? current - current % 2 : current;
        const end = wide.matches ? first + 1 : first;
        const old = direction > 0 ? book.children[wide.matches ? 1 : 0] : book.firstElementChild;
        book.replaceChildren();

        for (let n = first; n <= end; n++) {
            if (n === 0) {
                const cover = document.createElement("div");
                cover.className = "book-cover";
                const title = document.createElement("strong");
                title.textContent = words.bookTitle;
                cover.append("✝", title, words.town);
                book.append(cover);
                continue;
            }
            const image = new Image();
            // The PDF starts with an unprinted left leaf before numbered page 1.
            image.src = "history/" + (n + 1) + ".webp";
            image.alt = words.bookTitle + " — " + (words === tamil ? "பக்கம் " : "Page ") + n;
            image.loading = "lazy";
            book.append(image);
        }
        if (direction && old && !reduced.matches && old.animate) {
            old.classList.add("turning", direction > 0 ? "forward" : "backward");
            old.setAttribute("aria-hidden", "true");
            book.append(old);
            const turn = old.animate([
                { transform: "rotateY(0deg)" },
                { transform: "rotateY(" + (-direction * 95) + "deg)" }
            ], { duration: 380, easing: "ease-in-out" });
            turn.onfinish = () => old.remove();
        }
        picker.value = current;
        prev.disabled = first <= 1;
        next.disabled = end >= last;
    }

    function goTo(n) {
        const target = Math.max(1, Math.min(last, n));
        const step = wide.matches ? 2 : 1;
        const direction = Math.sign(Math.floor(target / step) - Math.floor(current / step));
        current = target;
        renderBook(direction);
    }

    function turnPage(direction) {
        if (direction > 0 ? next.disabled : prev.disabled) return;
        goTo(wide.matches ? current - current % 2 + direction * 2 : current + direction);
    }

    prev.onclick = () => turnPage(-1);
    next.onclick = () => turnPage(1);
    picker.onchange = () => goTo(Number(picker.value));
    reader.querySelectorAll("[data-page]").forEach(button => {
        button.onclick = () => goTo(Number(button.dataset.page));
    });
    reader.addEventListener("keydown", event => {
        if (event.target === picker) return;
        if (event.key === "ArrowRight") turnPage(1);
        if (event.key === "ArrowLeft") turnPage(-1);
    });
    book.addEventListener("touchstart", event => {
        startTouch = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    book.addEventListener("touchend", event => {
        if (!startTouch) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - startTouch.clientX;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(touch.clientY - startTouch.clientY)) {
            turnPage(dx < 0 ? 1 : -1);
        }
        startTouch = null;
    });
    wide.addEventListener("change", () => renderBook());
    reader.hidden = false;
    let saved = "en";
    try { saved = localStorage.getItem("churchLanguage"); } catch { /* Use English */ }
    changeLanguage(saved === "ta" ? "ta" : "en");
});
