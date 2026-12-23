function filtrarJogos() {
  const termo = document.getElementById('busca').value.toLowerCase();
  const cards = document.querySelectorAll('.card');

  cards.forEach(card => {
    const nomeJogo = card.getAttribute('data-nome');
    if (nomeJogo.includes(termo)) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}
