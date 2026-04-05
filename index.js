function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function downloadCV() {
  window.open('Omchand_CV.pdf', '_blank'); // ← Update this
}

function submitForm(e) {
  e.preventDefault();
  alert("Message received! Thank you.");
  e.target.reset();
}