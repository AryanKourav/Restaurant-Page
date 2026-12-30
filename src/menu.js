function menuPage() {
    const content = document.querySelector("#content");

    const heading = document.createElement("h1");
    heading.textContent = "Our Menu";

    const description = document.createElement("p");
    description.textContent = "Freshly prepared food, made with love.";

    const foodItems = [
        ["Pizza", "Cheesy and delicious pizza.", "₹199"],
        ["Burger", "Crispy patty with fresh vegetables.", "₹129"],
        ["Pasta", "Creamy pasta with a rich sauce.", "₹179"],
        ["French Fries", "Golden and crispy fries.", "₹99"],
        ["Cold Coffee", "Chilled coffee with a creamy taste.", "₹89"]
    ];

    content.appendChild(heading);
    content.appendChild(description);

    foodItems.forEach((food) => {
        const item = document.createElement("div");
        item.classList.add("food-item");

        const name = document.createElement("h2");
        name.textContent = food[0];

        const details = document.createElement("p");
        details.textContent = food[1];

        const price = document.createElement("p");
        price.textContent = food[2];

        item.appendChild(name);
        item.appendChild(details);
        item.appendChild(price);

        content.appendChild(item);
    });
}

export default menuPage;