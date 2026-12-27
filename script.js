const criacao = new Date("2026-12-27T00:00:00-03:00");
const agora = new Date();

const tempoDecorrido = agora - criacao;

console.log(tempoDecorrido);

const dias = Math.floor(tempoDecorrido / 86400000);
const horas = Math.floor(tempoDecorrido / 3600000)  % 24;
const minutos = Math.floor(tempoDecorrido / 60000) % 60;
const segundos = Math.floor(tempoDecorrido / 1000) %60;

const contador = document.getElementById("contador");
contador.textContent = dias + " dias " + horas + " horas " + minutos + " minutos " + segundos + " segundos";