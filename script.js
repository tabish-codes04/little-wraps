const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("enquiryForm");
const statusBox = document.getElementById("formStatus");
form.addEventListener("submit", async event => {
  event.preventDefault();
  const data = new FormData(form);
  const message = [
    "Hello Little Wraps! I'd like to enquire about an order.",
    "",
    `Name: ${data.get("name")}`,
    `Phone / Email: ${data.get("contact")}`,
    `Interested in: ${data.get("service")}`,
    `Needed by: ${data.get("date") || "Flexible"}`,
    `Details: ${data.get("details") || "I'd like to discuss the options."}`
  ].join("\n");

  statusBox.classList.add("show");
  try {
    await navigator.clipboard.writeText(message);
    statusBox.innerHTML = "Your enquiry message has been copied. Instagram will open in a new tab — open the <strong>@little.wraps_</strong> chat and paste the message to send it.";
  } catch (error) {
    statusBox.textContent = "Copying was blocked by your browser. Please copy the message below and send it to @little.wraps_ on Instagram:\n\n" + message;
  }
  window.open("https://ig.me/m/little.wraps_", "_blank", "noopener");
});
