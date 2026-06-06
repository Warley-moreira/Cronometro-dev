const mileseg = document.querySelector('.milissegundos');
const seg = document.querySelector('.segundos');
const min = document.querySelector('.minutos');

let miliNum = 0;
let segNum = 0;
let minuNum = 0;
let intervalo;

function milissegundos() {
    miliNum++;
    if (miliNum <= 10) {
        mileseg.innerHTML = '0' + miliNum;
    } else {
        mileseg.innerHTML = miliNum;
    }

    if (miliNum == 99) {
        miliNum = 0;
        segundos();
    }
}

function segundos() {
    segNum++;
    if (segNum < 10) {
        seg.innerHTML = '0' + segNum;
    } else {
        seg.innerHTML = segNum;
    }

    if (segNum == 59) {
        segNum = 0;
        minutos()
    }
}

function minutos() {
    minuNum++;
    if (minuNum < 10) {
        min.innerHTML = '0' + minuNum;
    } else {
        min.innerHTML = minuNum;
    }

}


function iniciar() {
    clearInterval(intervalo)
    intervalo = setInterval(() => {
        milissegundos();
    }, 10)
}

function parar() {
    clearInterval(intervalo);
}

function reiniciar() {
    clearInterval(intervalo);
    miliNum = 0;
    segNum = 0;
    minuNum = 0;
    mileseg.innerHTML = '00';
    seg.innerHTML = '00';
    min.innerHTML = '00';

}