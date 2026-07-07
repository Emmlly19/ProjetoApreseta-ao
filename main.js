// MENU MOBILE
var menuToggle = document.getElementById("menuToggle");
var navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});

// FORMULÁRIO
var formulario = document.getElementById("formulario");

function sanitize(str) {
  var div = document.createElement("div");
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

formulario.addEventListener("submit", function (e) {
  e.preventDefault();

  var nome = sanitize(document.getElementById("nome").value.trim());
  var email = sanitize(document.getElementById("email").value.trim());
  var mensagem = sanitize(document.getElementById("mensagem").value.trim());

  if (nome === "" || email === "" || mensagem === "") {
    alert("Por favor, preencha todos os campos.");
    return;
  }

  if (!emailRegex.test(email)) {
    alert("Por favor, insira um email válido.");
    return;
  }

  if (nome.length > 200 || email.length > 254 || mensagem.length > 5000) {
    alert("Um ou mais campos excedem o tamanho máximo permitido.");
    return;
  }

  alert("Mensagem enviada com sucesso!");
  formulario.reset();
});
