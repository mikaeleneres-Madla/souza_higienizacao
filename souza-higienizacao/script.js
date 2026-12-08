// 1) Menu responsivo (abre/fecha no celular)
const btnMenu = document.getElementById('btn-menu');
const menu = document.getElementById('menu');

btnMenu.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  btnMenu.setAttribute('aria-expanded', aberto);
});
menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('aberto');
    btnMenu.setAttribute('aria-expanded', 'false');
  });
});

// 2) Botões de orçamento: abrem o WhatsApp com o serviço escolhido
const NUMERO = '5561999348037';
document.querySelectorAll('.btn-orcamento').forEach(btn => {
  btn.addEventListener('click', () => {
    const servico = btn.dataset.servico;
    const texto = encodeURIComponent(`Olá! Gostaria de um orçamento para: ${servico}.`);
    window.open(`https://wa.me/${NUMERO}?text=${texto}`, '_blank');
  });
});

// 3) Validação do formulário de login
const form = document.getElementById('form-login');
const mensagem = document.getElementById('mensagem');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const senha = document.getElementById('senha').value;
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  mensagem.className = 'mensagem';
  if (!emailValido) {
    mensagem.textContent = 'Digite um e-mail válido.';
    mensagem.classList.add('erro');
  } else if (senha.length < 6) {
    mensagem.textContent = 'A senha deve ter pelo menos 6 caracteres.';
    mensagem.classList.add('erro');
  } else {
    mensagem.textContent = 'Login realizado com sucesso!';
    mensagem.classList.add('sucesso');
    form.reset();
  }
});

// 4) Ano automático no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();
