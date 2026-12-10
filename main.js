// Newsletter form.
// Set NEWSLETTER_ENDPOINT to your provider's form-post URL (e.g. Mailchimp, Buttondown,
// ConvertKit, Formspree). It receives a POST with an `email` field.
// While it is empty, the form only validates and shows a confirmation.
const NEWSLETTER_ENDPOINT = "";

const form = document.getElementById("newsletter-form");
const input = document.getElementById("hu-email");
const status = document.getElementById("form-status");

function setStatus(text, kind) {
  status.textContent = text;
  status.className = "form-status" + (kind ? " is-" + kind : "");
}

form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!input.checkValidity()) {
    input.setAttribute("aria-invalid", "true");
    setStatus("Please enter a valid email address.", "error");
    input.focus();
    return;
  }
  input.removeAttribute("aria-invalid");

  if (!NEWSLETTER_ENDPOINT) {
    setStatus("Thanks — you're on the list.", "ok");
    form.reset();
    return;
  }

  const button = form.querySelector("button");
  button.disabled = true;
  setStatus("Joining…");
  try {
    const res = await fetch(NEWSLETTER_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });
    if (!res.ok) throw new Error(res.statusText);
    setStatus("Thanks — you're on the list.", "ok");
    form.reset();
  } catch {
    setStatus("Something went wrong. Please try again.", "error");
  } finally {
    button.disabled = false;
  }
});

input?.addEventListener("input", () => {
  if (input.getAttribute("aria-invalid") && input.checkValidity()) {
    input.removeAttribute("aria-invalid");
    setStatus("");
  }
});
