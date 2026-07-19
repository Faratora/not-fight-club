const HEADER_HTML = `
<header>
    <nav class="header-nav container">
        <div data-screen="main" class="nav-link active">Main</div>
        <div class="header-nav__wrapper">
            <ul class="header-nav__list">
                <li><a href="main.html" data-screen="home" class="header-nav__item">Home</a></li>
                <li><a href="character.html" data-screen="character" class="header-nav__item">Character</a></li>
                <li><a href="setup.html" data-screen="settings" class="header-nav__item">Settings</a></li>
            </ul>
        </div>
    </nav>
</header>
`;

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const firstChild = body.firstElementChild;

  const div = document.createElement("div");
  div.innerHTML = HEADER_HTML.trim();
  const header = div.firstElementChild;

  if (firstChild) {
    body.insertBefore(header, firstChild);
  } else {
    body.appendChild(header);
  }

  // Пометить текущую страницу активной
  const currentPath = location.pathname.split("/").pop();
  const links = document.querySelectorAll(".header-nav__item");
  links.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPath) {
      link.classList.add("active");
    }
  });
});
