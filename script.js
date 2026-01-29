// Button Click Alert
document.getElementById("btn").addEventListener("click", function () {
  alert("Welcome to My Website!");
});

// Contact Form Submit
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Message sent successfully!");
});
