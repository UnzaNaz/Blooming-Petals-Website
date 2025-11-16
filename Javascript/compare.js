// AOS in title
AOS.init({
    duration: 1500,   // animation duration in ms
    once: true        // animation happens only once
});

// Store selected products in localStorage

// let selectedProducts = [];

// document.querySelectorAll('.compare-checkbox').forEach(checkbox => {
//     checkbox.addEventListener('change', function () {
//         if (this.checked) {
//             selectedProducts.push(this.value);
//         } else {
//             selectedProducts = selectedProducts.filter(p => p !== this.value);
//         }
//         localStorage.setItem('compareList', JSON.stringify(selectedProducts));

//         // Show compare button only if at least 2 products selected
//         const compareBtnContainer = document.getElementById('compare-btn-container');
//         if (selectedProducts.length >= 2) {
//             compareBtnContainer.style.display = "block";
//         } else {
//             compareBtnContainer.style.display = "none";
//         }
//     });
// });

// Products Data (from allproducts.html)
const products = {
    // Birthday
    "birthday-1": {
        image: "Images/allproducts-images/birthdaybasket.jpeg",
        name: "Bloom Haven",
        price: "8,000 PKR",
        flowers: "Rose, Daisies, Lilies",
        occasion: "Birthday",
        colors: "Shades of Pink, White, Peach"
    },
    "birthday-2": {
        image: "Images/allproducts-images/birthimage1.png",
        name: "Birthday Decoration",
        price: "20,000 PKR",
        flowers: "Lilies, Daisies, Roses",
        occasion: "Birthday",
        colors: "White, Yellow, Baby Pink"
    },
    "birthday-3": {
        image: "Images/allproducts-images/birthimage2.jpg",
        name: "Birthday Bouquet",
        price: "7,000 PKR",
        flowers: "Lilies, Daisy",
        occasion: "Birthday",
        colors: "White, Pink, Yellow"
    },

    // Wedding
    "wedding-1": {
        image: "Images/allproducts-images/wedding (1).jpeg",
        name: "Elegant Wedding Decor",
        price: "50,000 PKR",
        flowers: "Roses",
        occasion: "Wedding",
        colors: "Pink, White, Red"
    },
    "wedding-2": {
        image: "Images/allproducts-images/wedimage2.jpg",
        name: "Vows in Bloom",
        price: "15,000 PKR",
        flowers: "Lilies, Daisies, Roses",
        occasion: "Wedding",
        colors: "White, Pink, Peach"
    },
    "wedding-3": {
        image: "Images/allproducts-images/wedding-arch.jpeg",
        name: "Floral Horizon",
        price: "40,000 PKR",
        flowers: "Orchids, Roses",
        occasion: "Wedding",
        colors: "White, Pink, Purple"
    },

    // Anniversary
    "anniversary-1": {
        image: "Images/allproducts-images/anniversary-bouquet.jpeg",
        name: "Sweet-Heart Blooms",
        price: "15,000 PKR",
        flowers: "Roses, Sunflowers, Lilies",
        occasion: "Anniversary",
        colors: "Red, Pink, White, Yellow"
    },
    "anniversary-2": {
        image: "Images/allproducts-images/anniversary-decor.jpeg",
        name: "Anniversary Decoration",
        price: "40,000 PKR",
        flowers: "Roses, Daisies",
        occasion: "Anniversary",
        colors: "White, Pink, Peach, Red"
    },
    "anniversary-3": {
        image: "Images/allproducts-images/Red Roses.jpeg",
        name: "Scarlet Embrace",
        price: "20,000 PKR",
        flowers: "Red Roses",
        occasion: "Anniversary",
        colors: "Red"
    },

    // Graduation
    "graduation-1": {
        image: "Images/allproducts-images/grad-party.jpeg",
        name: "Graduation Glory",
        price: "25,000 PKR",
        flowers: "Roses, Daisies, Tulips",
        occasion: "Graduation",
        colors: "Pink, White, Peach, Yellow"
    },
    "graduation-2": {
        image: "Images/allproducts-images/graimage2.jpeg",
        name: "Petals of Success",
        price: "10,000 PKR",
        flowers: "Roses, Daisies",
        occasion: "Graduation",
        colors: "White, Pink, Peach"
    },
    "graduation-3": {
        image: "Images/allproducts-images/stage-decor.jpeg",
        name: "Petal Parade",
        price: "35,000 PKR",
        flowers: "Roses, Tulips",
        occasion: "Graduation",
        colors: "White, Pink, Yellow"
    },

    // Mother/Father Day
    "m-f-1": {
        image: "Images/allproducts-images/mothers-box.jpeg",
        name: "Sugar n Stems",
        price: "15,000 PKR",
        flowers: "Roses, Tulips",
        occasion: "Mother/Father Day",
        colors: "Pink, White, Peach"
    },
    "m-f-2": {
        image: "Images/allproducts-images/mothers-bouquet.jpeg",
        name: "Bouquet of Affection",
        price: "12,000 PKR",
        flowers: "Roses, Daisies",
        occasion: "Mother/Father Day",
        colors: "White, Peach"
    },
    "m-f-3": {
        image: "Images/allproducts-images/fathers-gift.jpeg",
        name: "Mug of Love",
        price: "8,000 PKR",
        flowers: "Sunflowers, Roses",
        occasion: "Father’s Day",
        colors: "Red, Pink, Yellow"
    },

    // Get Well Soon
    "getwell-1": {
        image: "Images/allproducts-images/getwell-decor.jpeg",
        name: "Get Well Soon Decor",
        price: "10,000 PKR",
        flowers: "Roses, Daisies, Orchids",
        occasion: "Get Well Soon",
        colors: "Pink, Purple, Peach"
    },
    "getwell-2": {
        image: "Images/allproducts-images/sunflowers-bouquet.jpeg",
        name: "Sunshine in Bloom",
        price: "10,000 PKR",
        flowers: "Sunflowers",
        occasion: "Get Well Soon",
        colors: "Yellow"
    },
    "getwell-3": {
        image: "Images/allproducts-images/getimage3.jpeg",
        name: "Wellness Bouquet",
        price: "10,000 PKR",
        flowers: "Daisies, Tulips, Lilies",
        occasion: "Get Well Soon",
        colors: "White, Pink, Yellow, Purple"
    },

    // Festival
    "festival-1": {
        image: "Images/allproducts-images/fesimage1.jpg",
        name: "Blossoms Decor",
        price: "35,000 PKR",
        flowers: "Roses, Sunflower, Daisy",
        occasion: "Festival",
        colors: "Pink, Red, Yellow, White"
    },
    "festival-2": {
        image: "Images/allproducts-images/religious.jpeg",
        name: "Heavenly Lilies",
        price: "15,000 PKR",
        flowers: "Lilies",
        occasion: "Festival",
        colors: "White"
    },
    "festival-3": {
        image: "Images/allproducts-images/fesimage3.jpg",
        name: "Garden Gateway",
        price: "25,000 PKR",
        flowers: "Daisies, Sunflower, Roses",
        occasion: "Festival",
        colors: "White, Pink, Red, Yellow"
    },

    // Decoration Items
    "decoration-1": {
        image: "Images/allproducts-images/decimage1.jfif",
        name: "Bloom Basket",
        price: "8,000 PKR",
        flowers: "Roses, Daisies, Lilies",
        occasion: "Decoration",
        colors: "Red, Yellow, Pink"
    },
    "decoration-2": {
        image: "Images/allproducts-images/tricycle.jpeg",
        name: "Floral Ride",
        price: "12,000 PKR",
        flowers: "Tulips",
        occasion: "Decoration",
        colors: "Yellow, Red, Purple"
    },
    "decoration-3": {
        image: "Images/allproducts-images/deciamge3.jpeg",
        name: "Blooming Reflection",
        price: "18,000 PKR",
        flowers: "Daisies, Lilies, Roses",
        occasion: "Decoration",
        colors: "White, Purple, Peach, Pink"
    },

    // Congratulations
    "congratulation-1": {
    image: "Images/allproducts-images/conimage1.jpeg",
    name: "Bloom & Choco Delight",
    price: "15,000 PKR",
    flowers: "Roses",
    occasion: "Congratulations",
    colors: "Red, Yellow, Pink"
  },
  "congratulation-2": {
    image: "Images/allproducts-images/conimage2.png",
    name: "Sweet Blooms Bouquet",
    price: "15,000 PKR",
    flowers: "Roses",
    occasion: "Congratulations",
    colors: "Pink, Red, Purple"
  },
  "congratulation-3": {
    image: "Images/allproducts-images/conimagge3.jpg",
    name: "Blooming Chocolates Box",
    price: "18,000 PKR",
    flowers: "Roses",
    occasion: "Congratulations",
    colors: "White, Purple, Peach, Pink"
  },

  // Jewellery
  "jewellery-1": {
    image: "Images/allproducts-images/floimage1.jpg",
    name: "Wrist Bloom",
    price: "10,000 PKR",
    flowers: "Roses, Daisies",
    occasion: "Floral Jewellery",
    colors: "Purple, Yellow, Pink"
  },
  "jewellery-2": {
    image: "Images/allproducts-images/floimage2.jpg",
    name: "Floral Earings",
    price: "10,000 PKR",
    flowers: "Orchids",
    occasion: "Floral Jewellery",
    colors: "Pink, White"
  },
  "jewellery-3": {
    image: "Images/allproducts-images/floimage3.jpg",
    name: "Floral Hairclip",
    price: "8,000 PKR",
    flowers: "Roses, Daisies, Sunflower",
    occasion: "Floral Jewellery",
    colors: "White, Purple, Peach, Yellow"
  },

  // Boutonnieres and Corsages
  "corsage-1": {
    image: "Images/allproducts-images/bonimage1.jpg",
    name: "Bloom Lapel",
    price: "15,000 PKR",
    flowers: "Roses, Lilies",
    occasion: "Boutonniere and Corsage",
    colors: "Red, Yellow, Pink"
  },
  "corsage-2": {
    image: "Images/allproducts-images/bonimage2.jpg",
    name: "Petal Pin",
    price: "10,000 PKR",
    flowers: "Roses",
    occasion: "Boutonniere and Corsage",
    colors: "Pink, Red, Purple"
  },
  "corsage-3": {
    image: "Images/allproducts-images/bonimage3.jpg",
    name: "Petal Cluster",
    price: "10,000 PKR",
    flowers: "Roses, Lilies",
    occasion: "Boutonniere and Corsage",
    colors: "White, Peach, Pink"
  }
};




// Load compare list from localStorage
const compareList = JSON.parse(localStorage.getItem('compareList')) || [];
let tableBody = "";

// If nothing selected
if (compareList.length === 0) {
  tableBody = "<tr><td colspan='6'>No products selected for comparison.</td></tr>";
} else {
  // IMAGE row
  let imageRow = "<tr><td><b>IMAGE</b></td>";
  compareList.forEach(p => {
    if (products[p]) {   // ✅ safety check
      imageRow += `<td><img src="${products[p].image}" alt="${products[p].name}" style="width:150px; border-radius:10px;"></td>`;
    }
  });
  imageRow += "</tr>";
  tableBody += imageRow;

  // Other attributes
  ["name", "price", "flowers", "occasion", "colors"].forEach(feature => {
    let row = `<tr><td><b>${feature.toUpperCase()}</b></td>`;
    compareList.forEach(p => {
      if (products[p]) {   // ✅ safety check
        row += `<td>${products[p][feature]}</td>`;
      }
    });
    row += "</tr>";
    tableBody += row;
  });
}

// Render into table
const compareTable = document.getElementById("compareTable");
if (compareTable) {
  compareTable.innerHTML = tableBody;
}




















// Load compare list on compare.html
// const compareList = JSON.parse(localStorage.getItem('compareList')) || [];
// let tableBody = "";


// // Add image row
// let imageRow = "<tr><td><b>IMAGE</b></td>";
// compareList.forEach(p => {
//     imageRow += `<td><img src="${products[p].image}" alt="${products[p].name}" style="width:150px; border-radius:10px;"></td>`;
// });
// imageRow += "</tr>";
// tableBody += imageRow;



// ["name", "price", "flowers", "occasion", "colors"].forEach(feature => {
//     let row = `<tr><td><b>${feature.toUpperCase()}</b></td>`;
//     compareList.forEach(p => {
//         row += `<td>${products[p][feature]}</td>`;
//     });
//     row += "</tr>";
//     tableBody += row;
// });

// if (document.getElementById("compareTable")) {
//     document.getElementById("compareTable").innerHTML = tableBody;
// }
