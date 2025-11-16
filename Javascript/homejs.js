
console.log("Blooming Petals homepage loaded.");

        AOS.init({
            duration: 1500,   // animation duration in ms
            once: true        // animation happens only once
        });


// window.addEventListener("DOMContentLoaded", () => {
//     const track = document.getElementById("galleryTrack");
//     const items = document.querySelectorAll(".gallery-item");
//     const itemWidth = items[0].offsetWidth + 10; // width + margin

//     // Clone first item and append at end for seamless loop
//     const firstClone = items[0].cloneNode(true);
//     track.appendChild(firstClone);

//     let index = 0;

//     setInterval(() => {
//       index++;
//       track.style.transition = "transform 0.6s ease-in-out";
//       track.style.transform = `translateX(${-index * itemWidth}px)`;

//       // Reset when reaching the clone
//       if (index === items.length) {
//         setTimeout(() => {
//           track.style.transition = "none"; // remove animation
//           track.style.transform = "translateX(0)";
//           index = 0;
//         }, 600); // match transition time
//       }
//     }, 1000); // slide every 1s
//   });
