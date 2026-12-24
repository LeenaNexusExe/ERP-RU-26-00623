const button = document.getElementById("toggle");
const details = document.getElementById("details");

button.addEventListener("click", function () {
  const isHidden = details.classList.toggle("hidden");
  button.textContent = isHidden ? "Show Details" : "Hide Details";
});