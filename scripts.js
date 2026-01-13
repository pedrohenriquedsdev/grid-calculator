function adicionarCaracter(caracter) {
    const valorInput = document.querySelector('.display').value

    document.querySelector('.display').value = valorInput + caracter;
    console.log(valorInput)
}


function limparTela() {
    document.querySelector('.display').value = ''
}

function calcular() {
    const valorInput = document.querySelector('.display').value
    document.querySelector('.display').value = eval(valorInput)
}

function inverte() {
    const display = document.querySelector('.display');
    display.value = display.value * -1;
}