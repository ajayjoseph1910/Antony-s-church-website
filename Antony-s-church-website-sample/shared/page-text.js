// Snapshot the actual page, including any server-published edits. Keep the
// original nodes so switching back to English also restores inline markup.
function pageText(selector) {
    const title = document.title;
    const entries = Array.from(document.querySelectorAll(selector), element => ({
        element,
        key: element.dataset.key || element.dataset.translate,
        nodes: Array.from(element.childNodes)
    }));
    let showingTamil = false;
    return function (language, tamil, tamilTitle = title) {
        const translate = language === "ta";
        document.title = translate ? tamilTitle : title;
        if (translate === showingTamil) return;
        for (const {element, key, nodes} of entries) {
            if (typeof tamil[key] !== "string") continue;
            if (translate) element.textContent = tamil[key];
            else element.replaceChildren(...nodes);
        }
        showingTamil = translate;
    };
}
