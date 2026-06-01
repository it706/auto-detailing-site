const packageButtons = document.querySelectorAll(".price-item");
const serviceSelect = document.querySelector("select[name='service']");
const form = document.querySelector(".lead-form");
const formStatus = document.querySelector(".form-status");
const phoneInput = document.querySelector("input[name='phone']");
let scrollTopButtonTimer;

const scrollTopButton = document.createElement("button");
scrollTopButton.type = "button";
scrollTopButton.textContent = "Наверх";
scrollTopButton.setAttribute("aria-label", "Вернуться наверх страницы");
scrollTopButton.style.cssText = `
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 20;
  min-height: 46px;
  border: 1px solid rgba(255, 255, 255, 0.38);
  border-radius: 999px;
  padding: 0 18px;
  color: #ffffff;
  background: rgba(17, 17, 17, 0.19);
  backdrop-filter: blur(12px);
  box-shadow: 0 14px 32px rgba(25, 28, 32, 0.12);
  font: 700 14px Manrope, Arial, sans-serif;
  cursor: pointer;
  opacity: 0;
  pointer-events: none;
  transform: translateY(8px);
  transition: opacity 160ms ease, transform 160ms ease;
`;
document.body.append(scrollTopButton);

const showScrollTopButton = () => {
  if (window.scrollY <= 520) {
    hideScrollTopButton();
    return;
  }

  scrollTopButton.style.opacity = "1";
  scrollTopButton.style.pointerEvents = "auto";
  scrollTopButton.style.transform = "translateY(0)";

  clearTimeout(scrollTopButtonTimer);
  scrollTopButtonTimer = setTimeout(hideScrollTopButton, 2200);
};

function hideScrollTopButton() {
  scrollTopButton.style.opacity = "0";
  scrollTopButton.style.pointerEvents = "none";
  scrollTopButton.style.transform = "translateY(8px)";
}

packageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    packageButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    serviceSelect.value = button.dataset.package;
    document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
  });
});

phoneInput.addEventListener("input", () => {
  const digits = phoneInput.value.replace(/\D/g, "").slice(0, 11);
  const normalizedDigits = digits.startsWith("8") ? `7${digits.slice(1)}` : digits;
  const parts = normalizedDigits.match(/^(\d{0,1})(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})$/);

  if (!parts) {
    phoneInput.value = digits;
    return;
  }

  const [, country, code, first, second, third] = parts;
  let formattedPhone = country ? `+${country}` : "";

  if (code) formattedPhone += ` ${code}`;
  if (first) formattedPhone += ` ${first}`;
  if (second) formattedPhone += `-${second}`;
  if (third) formattedPhone += `-${third}`;

  phoneInput.value = formattedPhone;
});

window.addEventListener("scroll", () => {
  showScrollTopButton();
});

window.addEventListener("pointerdown", (event) => {
  if (event.target === scrollTopButton) {
    return;
  }

  showScrollTopButton();
});

scrollTopButton.addEventListener("click", () => {
  hideScrollTopButton();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const name = formData.get("name").trim();
  const phone = formData.get("phone").trim();
  const service = formData.get("service");
  const phoneDigits = phone.replace(/\D/g, "");

  if (!name || !phone) {
    formStatus.textContent = "Заполните имя и телефон.";
    return;
  }

  if (phoneDigits.length !== 11) {
    formStatus.textContent = "Телефон должен содержать ровно 11 цифр.";
    return;
  }

  formStatus.textContent = `Спасибо, ${name}! Заявка на "${service}" принята. Мы перезвоним по номеру ${phone}.`;
  form.reset();
});
