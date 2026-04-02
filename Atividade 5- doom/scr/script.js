
// Identidade
const nomeUsuario = document.querySelector("#nome-usuario");
nomeUsuario.textContent = "Ricardo ";

// Avatar
const fotoPerfil = document.querySelector("#foto-perfil");
fotoPerfil.src = "https://lh3.googleusercontent.com/-A3EpsAZIAxQ/AAAAAAAAAAI/AAAAAAAAAAA/ALKGfkl3iiXzr1aWaMeKoghEuv5Aooxmbg/photo.jpg?sz=46";

// Personalização
const container = document.querySelector("#container-perfil");
container.style.backgroundColor = "#6783";  

// Status Real
const status = document.querySelector("#badge-status");
status.textContent = "Status: Ativo";
status.classList.add("online");
// Auditoria:
const skills = document.querySelectorAll(".skill");
console.log("Total de skills:", skills.length);