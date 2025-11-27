document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("a[href$='.html']");
  const body = document.body;

  body.classList.add("page-enter");
  requestAnimationFrame(() => {
    body.classList.add("page-enter-active");
  });

  links.forEach(link => {
    link.addEventListener("click", e => {
      const href = link.getAttribute("href");
      if (href && !href.startsWith("#") && !link.hasAttribute("target")) {
        e.preventDefault();
        body.classList.add("page-exit");
        requestAnimationFrame(() => {
          body.classList.add("page-exit-active");
        });

        setTimeout(() => {
          window.location.href = href;
        }, 600); 
      }
    });
  });
});
