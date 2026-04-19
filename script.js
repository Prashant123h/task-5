const search = document.getElementById("search");
const blogs = document.querySelectorAll(".blog-card");

search.addEventListener("input", () => {
let value = search.value.toLowerCase();

blogs.forEach(blog => {
let text = blog.textContent.toLowerCase();
blog.style.display = text.includes(value) ? "block" : "none";
});
});