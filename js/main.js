

document.getElementById('hireBtn').addEventListener("click", function() {
  alert("Welcome! Contact me on WhatsApp: +970593968685");
});

window.addEventListener("scroll", function() {
  const header = document.getElementById("MainHeader");
  header.style.background = window.scrollY > 50 ? "#000" : "transparent";
});