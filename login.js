
function handleLogin() {
  const email = document.getElementById("emailInput").value;
  if (email) {
    console.log("Utilisateur connecté:", email);
    window.location.href = "dashboard.html";
  } else {
    alert("Veuillez entrer une adresse e-mail.");
  }
}
