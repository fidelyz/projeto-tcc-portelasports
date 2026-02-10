const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");

loginBtn.onclick = () => {
  loginModal.style.display = "block";
};

function closeLogin() {
  loginModal.style.display = "none";
}

function register() {
  localStorage.setItem("user", user.value);
  localStorage.setItem("pass", pass.value);
  alert("Usuário cadastrado!");
}

function login() {
  alert("Bem-vindo, " + user.value);
  closeLogin();
}