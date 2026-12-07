const container = document.getElementById("container");
const registerBtn = document.getElementsById("register");
const loginBtn = document.getElementById("login");

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.add("active");
});
