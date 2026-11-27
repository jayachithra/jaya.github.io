// Keep links to the former single-page portfolio useful.
const legacySections = {
    "#portfolio": "about/#contribution",
    "#contribution": "about/#contribution",
    "#about": "about/",
    "#contact": "about/#contact",
    "#blogs": "./#writing"
};

function routeLegacySection() {
    const destination = legacySections[window.location.hash];
    if (destination) {
        window.location.replace(new URL(destination, window.location.href).href);
    }
}

routeLegacySection();
window.addEventListener("hashchange", routeLegacySection);
