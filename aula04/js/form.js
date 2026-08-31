
function tabuada() {
    valor = document.getElementById("txtValor");
    tabuadas = document.getElementById("tabuada")
    tab = "";
    if (valor.value == "") {
        alert("Preencher campo!");
        valor.focus(); //deixar o cursor piscando
    } else {
        for (i = 1; i <= 10; i++) {
            tab = tab + i + " x " + valor.value + " = " + (i * valor.value) + "<br>";
        }
    }
    tabuadas.innerHTML = tab;
    valor.value = ""; //apaga o que foi digitado no campo
    valor.focus(); //deixar o cursor piscando
}