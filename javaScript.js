// tamanho base da fonte
let tamanhoFonte = parseInt(localStorage.getItem('tamanhoFonte')) || 16;
document.body.style.fontSize = tamanhoFonte + "px";

function alterarFonte(valor) {
    tamanhoFonte += valor;
    if (tamanhoFonte < 12) tamanhoFonte = 12; // limite mínimo
    if (tamanhoFonte > 24) tamanhoFonte = 24; // limite máximo
    document.body.style.fontSize = tamanhoFonte + "px";
    localStorage.setItem('tamanhoFonte', tamanhoFonte); // guarda a preferência
}
