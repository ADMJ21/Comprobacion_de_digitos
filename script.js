function comprobar() {
    let numeroInput = document.getElementById("numero");
    let resultado = document.getElementById("resultado");
    let valor = numeroInput.value;

    if (!valor || valor <= 0 || !Number.isInteger(Number(valor))) {
        resultado.textContent = "Por favor, ingrese un número entero positivo.";
        return;
    }

    let cifras = valor.length;

    if (cifras === 1) {
        resultado.textContent = "El número tiene 1 cifra.";
    } else if (cifras === 2) {
        resultado.textContent = "El número tiene 2 cifras.";
    } else if (cifras === 3) {
        resultado.textContent = "El número tiene 3 cifras.";
    } else {
        resultado.textContent = "Error: El número tiene más de 3 cifras.";
    }
}