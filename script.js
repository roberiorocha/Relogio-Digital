function atualizaRelogio() {
  const timeElement = document.getElementById('relogio');
  const agora       = new Date();
  const horas       = agora.getHours().toString().padStart(2, 0);
  const minutos     = agora.getMinutes().toString().padStart(2, 0);
  const segundos    = agora.getSeconds().toString().padStart(2, 0);
  
  timeElement.textContent = `${horas}:${minutos}:${segundos}`;
}

setInterval(atualizaRelogio, 1000);
atualizaRelogio();