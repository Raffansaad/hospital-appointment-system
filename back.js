function showLogin() {
  new bootstrap.Modal(document.getElementById('loginModal')).show();
}

function showRegister() {
  new bootstrap.Modal(document.getElementById('registerModal')).show();
}

function register() {
  let name = document.getElementById("registerName").value;
  let email = document.getElementById("registerEmail").value;
  let password = document.getElementById("registerPassword").value;

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find(user => user.email === email)) {
    alert("User already exists!");
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration Successful!");
  bootstrap.Modal.getInstance(document.getElementById('registerModal')).hide();
}

function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("Invalid Credentials");
    return;
  }

  localStorage.setItem("loggedInUser", JSON.stringify(user));

  document.getElementById("authButtons").style.display = "none";
  document.getElementById("userSection").style.display = "block";
  document.getElementById("welcomeUser").innerText = "Welcome, " + user.name;

  bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
}

function logout() {
  localStorage.removeItem("loggedInUser");
  location.reload();
}

window.onload = function () {
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (user) {
    document.getElementById("authButtons").style.display = "none";
    document.getElementById("userSection").style.display = "block";
    document.getElementById("welcomeUser").innerText = "Welcome, " + user.name;
  }
}