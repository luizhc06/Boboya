// Relogio do topo, em horario de Brasilia. O HTML ja traz "--:--", entao quem
// abre sem JavaScript ve um mostrador parado e nao um buraco. So hora e minuto
// (segundo correndo e movimento sem fim), virando junto com o minuto; quem pediu
// menos movimento ve a hora de quando abriu a pagina, parada.
const alvos = document.querySelectorAll('[data-relogio]');

if (alvos.length > 0) {
  const formato = new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit', minute: '2-digit', hour12: false,
    timeZone: 'America/Sao_Paulo',
  });
  const tic = () => {
    const agora = formato.format(new Date());
    for (const alvo of alvos) alvo.textContent = agora;
  };
  tic();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setTimeout(() => { tic(); setInterval(tic, 60000); }, 60000 - (Date.now() % 60000));
  }
}
