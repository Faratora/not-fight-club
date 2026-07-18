document.addEventListener("DOMContentLoaded", () => {
  const nameInput = document.getElementById("charName");
  if (nameInput && NameManager.hasName()) {
    nameInput.value = NameManager.getName();
  }

  const createBtn = document.getElementById("createBtn");
  if (createBtn) {
    const feedback = document.getElementById("feedback");

    createBtn.addEventListener("click", () => {
      const name = nameInput.value.trim();
      if (!name) {
        feedback.textContent = "Please enter a character name.";
        feedback.style.color = "red";
        feedback.classList.remove("hidden");
        return;
      }

      NameManager.setName(name);

      feedback.textContent = `Character "${name}" created successfully!`;
      feedback.style.color = "green";
      feedback.classList.remove("hidden");

      const encoded = encodeURIComponent(name);
      window.location.href = `main.html?name=${encoded}`;
    });
  }
});
