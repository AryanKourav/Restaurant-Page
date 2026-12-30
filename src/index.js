import homePage from "./home.js";
import menuPage from "./menu.js";
import aboutPage from "./about.js";
import "./styles.css";

const content = document.querySelector("#content");

const home = document.querySelector("#home");
const menu = document.querySelector("#menu");
const about = document.querySelector("#about");

function clearContent() {
    content.replaceChildren();
}

home.addEventListener("click", () => {
    clearContent();
    homePage();
});

menu.addEventListener("click", () => {
    clearContent();
    menuPage();
});

about.addEventListener("click", () => {
    clearContent();
    aboutPage();
});

homePage();