const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const scrollTopBtn = document.querySelector(".scroll-top");
const contactForm = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      nav.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

function setFieldError(id, message) {
  const field = document.querySelector(`#${id}`)?.closest(".field");
  const errorEl = document.querySelector(`[data-error-for="${id}"]`);

  if (!field || !errorEl) return;

  if (message) {
    field.classList.add("field--invalid");
    errorEl.textContent = message;
  } else {
    field.classList.remove("field--invalid");
    errorEl.textContent = "";
  }
}

function validateForm(data) {
  let valid = true;

  if (!data.name.trim()) {
    setFieldError("name", "이름을 입력해주세요.");
    valid = false;
  } else {
    setFieldError("name", "");
  }

  if (!data.email.trim()) {
    setFieldError("email", "이메일을 입력해주세요.");
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    setFieldError("email", "올바른 이메일 형식이 아닙니다.");
    valid = false;
  } else {
    setFieldError("email", "");
  }

  if (!data.message.trim()) {
    setFieldError("message", "메시지를 입력해주세요.");
    valid = false;
  } else if (data.message.trim().length < 10) {
    setFieldError("message", "10자 이상으로 작성해주세요.");
    valid = false;
  } else {
    setFieldError("message", "");
  }

  return valid;
}

if (contactForm && feedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    feedback.textContent = "";

    const formData = new FormData(contactForm);
    const data = {
      name: formData.get("name") || "",
      email: formData.get("email") || "",
      message: formData.get("message") || "",
    };

    if (!validateForm(data)) {
      feedback.textContent = "필수 항목을 확인해주세요.";
      feedback.style.color = "#ff4b81";
      return;
    }

    contactForm.reset();
    feedback.textContent = "메시지가 작성되었습니다. 감사합니다!";
    feedback.style.color = "#c79dff";
  });
}

