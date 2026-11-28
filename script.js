const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");

const showError = (input) => {
  const formField = input.closest("[data-form-field]");
  const errorMsg = formField.querySelector("[data-error-msg]");

  formField.classList.add("form__field--error");
  input.setAttribute("aria-invalid", "true");

  if (input.validity.valueMissing) {
    errorMsg.textContent = `${input.ariaLabel} cannot be empty`;
    input.placeholder = input.type === "email" ? "email@example/com" : "";
  } else if (input.validity.typeMismatch && input.type === "email") {
    errorMsg.textContent = "Looks like this is not an email";
  }
};

const hideError = (input) => {
  const formField = input.closest("[data-form-field]");
  const errorMsg = formField.querySelector("[data-error-msg]");

  if (formField.classList.contains("form__field--error") && input.checkValidity()) {
    formField.classList.remove("form__field--error");
    input.setAttribute("aria-invalid", "false");
    input.placeholder = input.ariaLabel;
    errorMsg.textContent = "";
  }
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let isFormValid = true;

  formInputs.forEach((input) => {
    if (!input.checkValidity()) {
      isFormValid = false;
      showError(input);
    }
  });

  if (isFormValid) {
    form.reset();
  }
});

formInputs.forEach((input) => {
  input.addEventListener("input", (e) => {
    const formField = input.closest("[data-form-field]");

    if (formField.classList.contains("form__field--error") && input.checkValidity()) {
      hideError(input);
    }
  });
});
