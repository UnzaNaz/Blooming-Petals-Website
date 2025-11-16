
AOS.init({
    duration: 1500,   // animation duration in ms
    once: true        // animation happens only once
});

function viewFlower(flowerName) {
    localStorage.setItem('showFlower', flowerName);
    window.location.href = "flower-details.html";
}
