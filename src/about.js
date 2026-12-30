function aboutPage() {
    const content = document.querySelector("#content");

    const heading = document.createElement("h1");
    heading.textContent = "About Us";

    const description = document.createElement("p");
    description.textContent =
        "Welcome to Gusteau Delight! We believe that good food brings people together. Our goal is to serve tasty, fresh and affordable food in a comfortable environment.";

    const contact = document.createElement("p");
    contact.textContent = "Visit us and make your day a little more delicious!";

    content.appendChild(heading);
    content.appendChild(description);
    content.appendChild(contact);
}

export default aboutPage;