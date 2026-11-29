const form = document.getElementById("reportForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const category = document.getElementById("category").value;
  const details = document.getElementById("details").value.trim();

  if (!category || !details) {
    message.textContent = "Please choose a category and describe the concern.";
    return;
  }

  message.textContent = `Report preview ready: ${category}. This is a demo only; nothing has been submitted.`;
});
