/* Dark Mode */
function toggleDark() {
  document.body.classList.toggle("dark");
}

/* Copy Email */
function copyEmail() {
  const email = document.getElementById("email").innerText;
  navigator.clipboard.writeText(email);
  alert("Email copied to clipboard!");
}

/* Skill Filter */
function filterSkills(type) {
  const skills = document.querySelectorAll(".skills li");

  skills.forEach(skill => {
    if (type === "all" || skill.dataset.type === type) {
      skill.style.display = "block";
    } else {
      skill.style.display = "none";
    }
  });
}

/* Smooth Scroll */
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

/* Contact Form Validation */
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("emailForm").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields.");
    return false;
  }

  alert("Message sent! (Demo only)");
  return false;
}
