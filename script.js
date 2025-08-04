// btns /
document.addEventListener("DOMContentLoaded", function () {
  var btnOne = document.querySelector(".btn.one");
  var btnTwo = document.querySelector(".btn.two");
  if (btnOne) btnOne.classList.add("show");
  if (btnTwo) btnTwo.classList.add("show");
});
// about
const aboutImg = document.getElementById("about-img");
const aboutPart = document.querySelector(".part");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        aboutImg.classList.add("grow");
        aboutPart.classList.add("partRight");
      } else {
        aboutImg.classList.remove("grow");
        aboutPart.classList.remove("partRight");
      }
    });
  },
  { threshold: 0.3 }
); // Trigger when 30% of section is visible

observer.observe(document.getElementById("about"));

// locatoin

const locationImg = document.querySelector(".location-img");
const locationPart = document.querySelector(".con-left");

const viewr = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        locationImg.classList.add("grow");
        locationPart.classList.add("partRight");
      } else {
        locationImg.classList.remove("grow");
        locationPart.classList.remove("partRight");
      }
    });
  },
  { threshold: 0.3 }
); // Trigger when 30% of section is visible

viewr.observe(document.getElementById("location"));

// blocks

const blockOne = document.querySelector("#block-one");
const blockTwo = document.querySelector("#block-two");
const blockThree = document.querySelector("#block-three");

const watch = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        blockOne.classList.add("left");
        blockTwo.classList.add("bottom");
        blockThree.classList.add("right");
      } else {
        blockOne.classList.remove("left");
        blockThree.classList.remove("right");
      }
    });
  },
  { threshold: 0.3 }
); // Trigger when 30% of section is visible

watch.observe(document.getElementById("baking"));

// Toggle navigation menu on mobile
document.addEventListener("DOMContentLoaded", function () {
  var menuToggle = document.querySelector(".menu-toggle");
  var navList = document.querySelector("nav .container .right-nav ul");
  if (menuToggle && navList) {
    menuToggle.addEventListener("click", function () {
      navList.classList.toggle("show");
    });
  }

  // Baking section slider for mobile
  function bakingSliderInit() {
    var blocks = document.querySelectorAll(".baking .container .two .block");
    var prevBtn = document.getElementById("prev-slide");
    var nextBtn = document.getElementById("next-slide");
    if (!blocks.length || !prevBtn || !nextBtn) return;
    var current = 0;
    function showBlock(idx) {
      blocks.forEach(function (block, i) {
        block.classList.toggle("active", i === idx);
      });
    }
    showBlock(current);
    prevBtn.addEventListener("click", function () {
      current = (current - 1 + blocks.length) % blocks.length;
      showBlock(current);
    });
    nextBtn.addEventListener("click", function () {
      current = (current + 1) % blocks.length;
      showBlock(current);
    });
  }
  if (window.innerWidth <= 768) bakingSliderInit();
  window.addEventListener("resize", function () {
    if (window.innerWidth <= 768) bakingSliderInit();
  });
});
