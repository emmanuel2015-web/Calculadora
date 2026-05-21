let operandoa;
let operandob;
let operacion;
function init() {
    let resultado=document.getElementById('resultado');
    document.getElementById('cero').addEventListener('click', function(){agregarNumero('0'); });
    document.getElementById('uno').addEventListener('click', function() { agregarNumero('1'); });
    document.getElementById('dos').addEventListener('click', function() { agregarNumero('2'); });
    document.getElementById('tres').addEventListener('click', function() { agregarNumero('3'); });
    document.getElementById('cuatro').addEventListener('click', function() { agregarNumero('4'); });
    document.getElementById('cinco').addEventListener('click', function() { agregarNumero('5'); });
    document.getElementById('seis').addEventListener('click', function() { agregarNumero('6'); });
    document.getElementById('siete').addEventListener('click', function() { agregarNumero('7'); });
    document.getElementById('ocho').addEventListener('click', function() { agregarNumero('8'); });
    document.getElementById('nueve').addEventListener('click', function() { agregarNumero('9'); });

    document.getElementById('suma').addEventListener('click', function() { elegirOperacion('+'); });
    document.getElementById('resta').addEventListener('click', function() { elegirOperacion('-'); });
    document.getElementById('multiplicacion').addEventListener('click', function() { elegirOperacion('*'); });
    document.getElementById('division').addEventListener('click', function() { elegirOperacion('/'); });

    document.getElementById('igual').addEventListener('click', function() { calcular(); });
    document.getElementById('reset').addEventListener('click', function() { limpiar(); });

    document.getElementById('raiz').addEventListener('click', function() { calcularRaiz(); });
    document.getElementById('potencia').addEventListener('click', function() { calcularPotencia(); });
    document.getElementById('porcentaje').addEventListener('click', function() { calcularPorcentaje(); });
}
function agregarNumero(num) {
    let resultado = document.getElementById('resultado');
    if (operacion == undefined) {
        if (operandoa == undefined) {
            operandoa = num;
        } else {
            operandoa = operandoa + num;
        }
        resultado.innerHTML = operandoa;
    } else {
        if (operandob == undefined) {
            operandob = num;
        } else {
            operandob = operandob + num;
        }
        resultado.innerHTML = operandob;
    }
}
function elegirOperacion(op) {
    if (operandoa == undefined) {
        return;
    }
    operacion = op;
}
function calcular() {
    let resultado = document.getElementById('resultado');
    if (operandoa == undefined || operandob == undefined || operacion == undefined) {
        return;
    }
    let a = parseFloat(operandoa);
    let b = parseFloat(operandob);
    let res;
    if (operacion == '+') {
        res = a + b;
    } else if (operacion == '-') {
        res = a - b;
    } else if (operacion == '*') {
        res = a * b;
    } else if (operacion == '/') {
        if (b == 0) {
            resultado.innerHTML = 'Error';
            limpiar();
            return;
        }
        res = a / b;
    }
    resultado.innerHTML = res;
    operandoa = String(res);
    operandob = undefined;
    operacion = undefined;
}
function calcularRaiz() {
    let resultado = document.getElementById('resultado');
    if (operandoa == undefined) {
        return;
    }
    let a = parseFloat(operandoa);
    if (a < 0) {
        resultado.innerHTML = 'Error';
        limpiar();
        return;
    }
    let res = Math.sqrt(a);
    resultado.innerHTML = res;
    operandoa = String(res);
    operandob = undefined;
    operacion = undefined;
}
function calcularPotencia() {
    let resultado = document.getElementById('resultado');
    if (operandoa == undefined) {
        return;
    }
    let a = parseFloat(operandoa);
    let res = Math.pow(a, 2);
    resultado.innerHTML = res;
    operandoa = String(res);
    operandob = undefined;
    operacion = undefined;
}
function calcularPorcentaje() {
    let resultado = document.getElementById('resultado');
    if (operandoa == undefined) {
        return;
    }
    let a = parseFloat(operandoa);
    let res = a / 100;
    resultado.innerHTML = res;
    operandoa = String(res);
    operandob = undefined;
    operacion = undefined;
}
function limpiar() {
    operandoa = undefined;
    operandob = undefined;
    operacion = undefined;
    document.getElementById('resultado').innerHTML = '0';
}