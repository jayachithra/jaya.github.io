// Keep links to the former single-page portfolio useful.
const legacySections = {
    "#portfolio": "about.html#portfolio",
    "#contribution": "about.html#contribution",
    "#about": "about.html",
    "#contact": "about.html#contact",
    "#blogs": "#writing"
};

function routeLegacySection() {
    const destination = legacySections[window.location.hash];
    if (destination) {
        window.location.replace(new URL(destination, window.location.href).href);
    }
}

routeLegacySection();
window.addEventListener("hashchange", routeLegacySection);
