const burger = document.getElementById("navBurger");
const links = document.getElementById("navLinks");

burger.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");

    burger.setAttribute("aria-expanded", String(isOpen));
});

links.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
        links.classList.remove("is-open");

        burger.setAttribute("aria-expanded", "false");
    }
});
