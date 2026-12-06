const WHATSAPP_NUMBER = "254797250282";

const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  });
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const enquiryForm = document.querySelector("#enquiry-form");
enquiryForm?.addEventListener("submit", event => {
  event.preventDefault();
  if (!enquiryForm.reportValidity()) return;

  const data = new FormData(enquiryForm);
  const message = [
    "Hello Mashallah Digital Solutions, I would like to discuss a project.",
    "",
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
    `Service: ${data.get("service")}`,
    `Budget: ${data.get("budget") || "Prefer to discuss"}`,
    `Project details: ${data.get("message")}`
  ].join("\n");

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  const status = document.querySelector("#form-status");
  if (status) status.textContent = "WhatsApp is opening with your enquiry. Review the message and press Send in WhatsApp.";
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
