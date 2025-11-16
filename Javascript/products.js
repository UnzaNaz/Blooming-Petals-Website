AOS.init({
  duration: 1500,
  once: true
});

// products.js
let selectedProducts = JSON.parse(localStorage.getItem("compareList")) || [];

// Clear old compare list whenever user visits allproducts.html
localStorage.removeItem("compareList");


// update compare button visibility
function updateCompareBtn() {
  const compareBtnContainer = document.getElementById("compare-btn-container");
  if (!compareBtnContainer) return;

  if (selectedProducts.length >= 2) {
    compareBtnContainer.style.display = "block";
  } else {
    compareBtnContainer.style.display = "none";
  }
}

// handle checkbox clicks
document.querySelectorAll(".compare-checkbox").forEach(checkbox => {
  checkbox.addEventListener("change", function () {
    if (this.checked) {
      if (!selectedProducts.includes(this.value)) {
        selectedProducts.push(this.value);
      }
    } else {
      selectedProducts = selectedProducts.filter(p => p !== this.value);
    }
    localStorage.setItem("compareList", JSON.stringify(selectedProducts));
    updateCompareBtn();
  });

  // Reset state on page load
  checkbox.checked = false;
});

// initialize button state
updateCompareBtn();






//  -----------------------------------------------------------------------------------------


// AOS.init({
//   duration: 1500,   // animation duration in ms
//   once: true        // animation happens only once
// });

// // products.js
// window.onload = function () {
//   const checkboxes = document.querySelectorAll('.compare-checkbox'); // use 1 consistent class
//   const compareBtnContainer = document.getElementById('compare-btn-container');

//   // Reset all checkboxes + hide button on reload
//   checkboxes.forEach(cb => cb.checked = false);
//   compareBtnContainer.style.display = 'none';

//   // Add change listener
//   checkboxes.forEach(cb => {
//     cb.addEventListener('change', () => {
//       const checkedCount = document.querySelectorAll('.compare-checkbox:checked').length;

//       if (checkedCount >= 2) {
//         compareBtnContainer.style.display = 'block';
//       } else {
//         compareBtnContainer.style.display = 'none';
//       }
//     });
//   });
// };





// ------------------------------------------------------------------------------------------------------------



// AOS.init({
//     duration: 1500,   // animation duration in ms
//     once: true        // animation happens only once
// });


// // products.js

// let selectedProducts = JSON.parse(localStorage.getItem("compareList")) || [];

// // update UI (compare button)
// function updateCompareBtn() {
//     const compareBtnContainer = document.getElementById("compare-btn-container");
//     if (!compareBtnContainer) return;

//     if (selectedProducts.length >= 2) {
//         compareBtnContainer.style.display = "block";
//     } else {
//         compareBtnContainer.style.display = "none";
//     }
// }

// // handle checkbox clicks
// document.querySelectorAll(".compare-checkbox").forEach(checkbox => {
//     checkbox.addEventListener("change", function () {
//         if (this.checked) {
//             if (!selectedProducts.includes(this.value)) {
//                 selectedProducts.push(this.value);
//             }
//         } else {
//             selectedProducts = selectedProducts.filter(p => p !== this.value);
//         }
//         localStorage.setItem("compareList", JSON.stringify(selectedProducts));
//         updateCompareBtn();
//     });

//     // Keep checked state after reload
//     // if (selectedProducts.includes(checkbox.value)) {
//     //     checkbox.checked = true;
//     // }
// });

// // initialize
// updateCompareBtn();

// // On reload
// window.onload = function () {
//     const checkboxes = document.querySelectorAll('.product-check');
//     const compareBtn = document.getElementById('compareBtn');

//     // Reset all checkboxes and hide compare button on reload
//     checkboxes.forEach(cb => cb.checked = false);
//     compareBtn.style.display = 'none';

//     // Add event listener to each checkbox
//     checkboxes.forEach(cb => {
//       cb.addEventListener('change', () => {
//         const checkedCount = document.querySelectorAll('.product-check:checked').length;
        
//         if (checkedCount >= 2) {
//           compareBtn.style.display = 'block';
//         } else {
//           compareBtn.style.display = 'none';
//         }
//       });
//     });
//   };





// on page reload
//  window.onload = function () {
//     // Uncheck all checkboxes
//     document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);

//     // Hide the compare button
//     const compareBtn = document.getElementById('compare-btn');
//     if (compareBtn) {
//       compareBtn.style.display = 'none';
//     }
//   };


  // Clear all checkboxes on page load
//   window.onload = function () {
//     document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
//   };


