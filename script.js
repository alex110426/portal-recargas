let plataformaAtual = 'todos';

function selecionarPlataforma(plataforma, botaoClicado) {
  plataformaAtual = plataforma;

  document.querySelectorAll('.filtro-btn').forEach(btn => {
    btn.classList.remove('ativo');
  });
  botaoClicado.classList.add('ativo');

  aplicarFiltros();
}

function aplicarFiltros() {
  const termo = document.getElementById('busca').value.toLowerCase();
  const cards = document.querySelectorAll('.card');
  let visiveis = 0;

  cards.forEach(card => {
    const nomeJogo = card.getAttribute('data-nome');
    const plataformas = card.getAttribute('data-plataforma');

    const bateNome = nomeJogo.includes(termo);
    const batePlataforma = plataformaAtual === 'todos' || plataformas.includes(plataformaAtual);

    if (bateNome && batePlataforma) {
      card.style.display = 'flex';
      visiveis++;
    } else {
      card.style.display = 'none';
    }
  });

  const aviso = document.getElementById('sem-resultados');
  aviso.style.display = visiveis === 0 ? 'block' : 'none';
}
