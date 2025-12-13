const user = document.getElementById("user");
const pass = document.getElementById("pass");
const ligth = document.getElementById("ligth");
const lamp = document.getElementById("lamp");
const loginBtn = document.getElementById("login-btn");
const string = document.getElementById("string");

// toggle lamp on/off with string
let lampOn = false;

string.addEventListener("click",() =>{
  lampOn = !lampOn;
  string.classList.add("active");

  if (lampOn) ligth.style.opacity = "1";
  else ligth.style.opacity = "0";

  setTimeout(() => string.classList.remove("active"), 300);
});

// eyes follow cursor
document.addEventListener("mousemove",(e) => {
  const eyes = document.querySelectorAll(".eye");

  eyes.forEach(eye => {
    let rect = eye.getBoundingClientRect();
    let eyeX = rect.left + rect.width / 2;
    let eyeY = rect.top + rect.height/ 2;

    let angle = Math.atan2(e.pageY - eyeY, e.pageX - eyeX);
    let moveX = Math.cos(angle) * 5;
    let moveY = Math.sin(angle) * 5;

    eye.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
});

// Blink animation
setInterval(() => {
  const eyes = document.querySelectorAll(".eye");
  eyes.forEach(eye => eye.style.height = "2px");

  setTimeout(() => {
    eyes.forEach(eye => eye.style.height = "10px");
  }, 150);
}, 3000);

// Lamp shakes on wrong login
loginBtn.addEventListener("click", () => {
  if (user.value.trim() === "" || pass.value.trim() === "") {
    lamp.classList.add("shake");
    setTimeout(() => lamp.classList.remove("shake"), 500);
  }
});