document.addEventListener("DOMContentLoaded", () => {
  const avatarOptions = document.querySelectorAll(".avatar-options img");
  const savedAvatar = localStorage.getItem("selectedAvatar");

  // Выделить сохранённый аватар
  avatarOptions.forEach((img) => {
    if (img.dataset.avatar === savedAvatar) {
      img.classList.add("selected");
    }
  });

  // Обработка клика
  avatarOptions.forEach((img) => {
    img.addEventListener("click", () => {
      avatarOptions.forEach((el) => el.classList.remove("selected"));
      img.classList.add("selected");
      localStorage.setItem("selectedAvatar", img.dataset.avatar);
    });
  });
});
