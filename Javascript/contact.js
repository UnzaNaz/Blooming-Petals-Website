AOS.init({
    duration: 1500,   // animation duration in ms
    once: true        // animation happens only once
});


document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('form');
  const toastEl = document.getElementById('successToast');
  const toast = new bootstrap.Toast(toastEl);

  form.addEventListener('submit', function(e) {
    e.preventDefault(); // prevent default form submission

    // Get form values
    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const message = form.querySelector('textarea').value.trim();

    // Regex: At least 2 alphabetic letters, can contain spaces (optional)
    const nameRegex = /^(?:.*[A-Za-z]){2,}.*$/;

    if (!name || !email || !message) {
      alert('Please fill all the fields before submitting.');
      return;
    }

    if (!nameRegex.test(name)) {
      alert('Name must contain at least 2 alphabetic characters and cannot be only numbers or special characters.');
      return;
    }

    toast.show(); // show success toast
    form.reset(); // optional: reset form fields
  });
});



// document.addEventListener('DOMContentLoaded', function() {
//   const form = document.querySelector('form');
//   const toastEl = document.getElementById('successToast');
//   const toast = new bootstrap.Toast(toastEl);

//   form.addEventListener('submit', function(e) {
//     e.preventDefault(); // prevent default form submission

//     // Check if all fields are filled
//     const name = form.querySelector('input[type="text"]').value.trim();
//     const email = form.querySelector('input[type="email"]').value.trim();
//     const message = form.querySelector('textarea').value.trim();

//     if(name && email && message){
//       toast.show(); // show toast
//       form.reset(); // optional: reset form fields
//     } else {
//       alert('Please fill all the fields before submitting.');
//     }
//   });
// });
