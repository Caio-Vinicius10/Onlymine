const InputSenha = document.getElementById("InputSenha");
const InputUsuario = document.getElementById("InputUsuario");
let resultado = document.getElementById("resultado");


function validarLogin() {
        
    if (InputUsuario.value.trim() === "admin" && InputSenha.value.trim() === "admin") {
        window.location.href = "paginas.pessoas/teste.html";
    } else {
       resultado.textContent = ("Usuário ou senha incorretos. Tente novamente.");
        InputSenha.value = "";
        InputUsuario.value = "";
    }
}
