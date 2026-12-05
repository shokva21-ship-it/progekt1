
let search = document.querySelector(".search input");
let searchBtn = document.querySelector(".search button");
let cards = document.querySelectorAll(".card");
let tags = document.querySelectorAll(".tags a");
let form = document.querySelector(".contact form");

function filterEvents() {
    let value = search.value.toLowerCase();

    cards.forEach(card => {
        let name = card.querySelector("h3").textContent.toLowerCase();
        let location = card.querySelector("p").textContent.toLowerCase();

        card.style.display = name.includes(value) || location.includes(value) ? "block" : "none";
    });
}

searchBtn.addEventListener("click", filterEvents);

search.addEventListener("input", filterEvents);

tags.forEach(tag => {
    tag.addEventListener("click", () => {
        let category = tag.textContent.trim().toLowerCase();

        tags.forEach(item => item.classList.remove("selected"));
        tag.classList.add("selected");

        cards.forEach(card => {
            let name = card.querySelector("h3").textContent.toLowerCase();

            let show = category === "all" ||
                category === "music" && name.includes("music") ||
                category === "gaming" && name.includes("esports") ||
                category === "sports" && name.includes("championship") ||
                category === "theatre" && name.includes("movie") ||
                category === "arts" && (name.includes("art") || name.includes("fashion")) ||
                category === "education" && (name.includes("conference") || name.includes("developer") || name.includes("summit"));

            card.style.display = show ? "block" : "none";
        });

        search.value = "";
    });
});

cards.forEach(card => {
    let btn = card.querySelector(".price a");

    btn.addEventListener("click", event => {
        event.preventDefault();

        let name = card.querySelector("h3").textContent;
        let price = card.querySelector(".price").childNodes[0].textContent.trim();

        alert(name + " selected!\nTicket price: " + price);
    });
});

form.addEventListener("submit", event => {
    event.preventDefault();

    let name = form.querySelector('input[type="text"]').value;
    let email = form.querySelector('input[type="email"]').value;
    let message = form.querySelector("textarea").value;

    if (name.trim() && email.trim() && message.trim()) {
        alert("Thank you, " + name + "! Your message has been received.");
        form.reset();
    } else {
        alert("Please fill in all fields!");
    }
});

let createBtn = document.querySelector("header .btn");

createBtn.addEventListener("click", event => {
    event.preventDefault();
    document.querySelector("#contact").scrollIntoView({
        behavior: "smooth"
    });
});

let observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll(".card, .features div, .abouttext, .contact").forEach(item => {
    item.classList.add("reveal");
    observer.observe(item);
});
