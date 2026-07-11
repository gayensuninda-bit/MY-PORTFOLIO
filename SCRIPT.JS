// Simple typing effect like in video
const subtitle = document.querySelector('.subtitle');
const text = "Full Stack & DSA Enthusiast";
let i = 0;

function typeWriter() {
  if (i < text.length) {
    subtitle.innerHTML = text.substring(0, i+1);
    i++;
    setTimeout(typeWriter, 100);
  }
}

window.onload = typeWriter;