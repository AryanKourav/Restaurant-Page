function homePage() {
    console.log("Homepage function called");
    const content = document.querySelector("#content");

    const heading = document.createElement("h1");
    heading.id = "heading";
    heading.textContent = "Gusteau Delight";

    const subheading = document.createElement("h2");
    subheading.id = "subheading";
    subheading.textContent = "Eat & Chill";

 

    content.appendChild(heading);
    content.appendChild(subheading);
    
}

export default homePage;