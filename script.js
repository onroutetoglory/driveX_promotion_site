const confirmBtn = document.getElementById("confirmBtn");
const deleteForm = document.getElementById("deleteForm");
const message = document.getElementById("message");

confirmBtn.addEventListener("click", () => {
  deleteForm.style.display = "block";
  confirmBtn.style.display = "none";
});

deleteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;

  if (email.trim() === "") {
    message.textContent = "Please enter a valid email.";
    message.style.color = "red";
    message.classList.remove("hidden");
    return;
  }

  // Simulate account deletion process
  message.textContent = `Account associated with ${email} has been deleted.`;
  message.style.color = "green";
  message.classList.remove("hidden");
  deleteForm.style.display = "none";
});
