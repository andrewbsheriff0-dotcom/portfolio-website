const themeToggle = document.querySelector("#themeToggle");
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});
navLinks.addEventListener("click", function () {
  navLinks.classList.remove("active");
});
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    projectCards.forEach(function (card) {
      const projectCategory = card.dataset.category;

      if (selectedCategory === "all" || selectedCategory === projectCategory) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});
const contactForm = document.querySelector("#contactForm");
const nameInput = document.querySelector("#nameInput");
const emailInput = document.querySelector("#emailInput");
const messageInput = document.querySelector("#messageInput");
const formMessage = document.querySelector("#formMessage");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const messageValue = messageInput.value.trim();

  formMessage.classList.remove("success", "error");

  if (nameValue === "" || emailValue === "" || messageValue === "") {
    formMessage.textContent = "Please fill in all fields.";
    formMessage.classList.add("error");
    return;
  }
  if (!emailValue.includes("@")) {
  formMessage.textContent = "Please enter a valid email address.";
  formMessage.classList.add("error");
  return;
}
if (messageValue.length > maxCharacters) {
  formMessage.textContent = `Message must be ${maxCharacters} characters or less.`;
  formMessage.classList.add("error");
  return;
}
  formMessage.textContent = "Thanks! Your message is ready to send.";
  formMessage.classList.add("success");

  contactForm.reset();
  charCount.textContent = `0 / ${maxCharacters} characters`;
charCount.style.color = "";
});
const charCount = document.querySelector("#charCount");
const maxCharacters = 200;

messageInput.addEventListener("input", function () {
  const currentLength = messageInput.value.length;

  charCount.textContent = `${currentLength} / ${maxCharacters} characters`;

  if (currentLength > maxCharacters) {
    charCount.style.color = "#dc2626";
  } else {
    charCount.style.color = "";
  }
});
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

sections.forEach(function (section) {
  observer.observe(section);
});