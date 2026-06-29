document.addEventListener('DOMContentLoaded', () => {
  const botao = document.getElementById('botao-contato');

  if (botao) {
    botao.addEventListener('click', () => {
      window.open('https://www.instagram.com/englishwithteacheradrian/', '_blank');
    });
  }
});