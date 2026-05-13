var swiper = new Swiper(".mySwiper", {
      loop: true,
      slidesPerView: 3,
      spaceBetween: 30,
    //   freeMode: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

    breakpoints: {
      200: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    540: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 50,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 50,
    },
  },
    });

const ThanksForEmail = document.getElementById("thanku");
const EmailSection = document.getElementById("email-section");
const form = document.querySelector("form");
const hamburger =document.getElementById("hamburger");
const mobileView = document.getElementById("mobile-view");
const closeMenu = document.getElementById("close-menu");
const signUp = document.querySelectorAll("#nav-btn");
const registerForm = document.getElementById("register");
const closeForm = document.querySelector(".cross-icon2");
const registerButton = document.querySelector(".reg-content")

hamburger.addEventListener("click",() =>{
  mobileView.classList.toggle("active");
});

closeMenu.addEventListener("click",() =>{
  mobileView.classList.toggle("active");
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  EmailSection.style.display = "none";
  ThanksForEmail.style.display = "flex";
});

signUp.forEach((elm) => {
  elm.addEventListener("click",() => {
  registerForm.style.display = "flex";
});
  
});

closeForm.addEventListener("click",() => {
  registerForm.style.display = "none";
});

registerButton.addEventListener("submit",() => {
  registerForm.style.display = "none";
});

