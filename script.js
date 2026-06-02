const resultado = document.getElementById("resultado");

function agregar(valor) {

    if (resultado.value === "0" || resultado.value === "Error") {
        resultado.value = valor;
    } else {
        resultado.value += valor;
    }
}

function limpiar() {
    resultado.value = "0";
}

function borrar() {

    resultado.value = resultado.value.slice(0, -1);

    if (resultado.value === "") {
        resultado.value = "0";
    }
}

function calcular() {

    try {

        if (resultado.value.trim() === "") {
            throw new Error();
        }

        if (/\/0(?!\d)/.test(resultado.value)) {
            throw new Error();
        }

        let respuesta = eval(resultado.value);

        if (!isFinite(respuesta)) {
            throw new Error();
        }

        resultado.value = respuesta;

    } catch {

        resultado.value = "Error";
    }
}