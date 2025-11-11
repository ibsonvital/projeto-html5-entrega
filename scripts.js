// scripts.js — máscaras simples e validação nativa
document.addEventListener('DOMContentLoaded', function(){
  // atualiza anos nos footers
  const yearEls = [document.getElementById('year'), document.getElementById('year-projects'), document.getElementById('year-cadastro')];
  yearEls.forEach(e => { if(e) e.textContent = new Date().getFullYear(); });

  // máscara CPF: 000.000.000-00
  const cpfEl = document.getElementById('cpf');
  if(cpfEl) cpfEl.addEventListener('input', function(e){
    let v = e.target.value.replace(/\D/g,'').slice(0,11);
    v = v.replace(/(\d{3})(\d)/,'$1.$2');
    v = v.replace(/(\d{3})(\d)/,'$1.$2');
    v = v.replace(/(\d{3})(\d{1,2})$/,'$1-$2');
    e.target.value = v;
  });

  // máscara telefone (brasileiro) — (00) 90000-0000 ou (00) 0000-0000
  const telEl = document.getElementById('telefone');
  if(telEl) telEl.addEventListener('input', function(e){
    let v = e.target.value.replace(/\D/g,'').slice(0,11);
    v = v.replace(/(\d{2})(\d)/,'($1) $2');
    v = v.replace(/(\d{5})(\d{4})$/,'$1-$2');
    v = v.replace(/(\d{4})(\d{4})$/,'$1-$2');
    e.target.value = v;
  });

  // máscara CEP: 00000-000
  const cepEl = document.getElementById('cep');
  if(cepEl) cepEl.addEventListener('input', function(e){
    let v = e.target.value.replace(/\D/g,'').slice(0,8);
    v = v.replace(/(\d{5})(\d)/,'$1-$2');
    e.target.value = v;
  });

  // validação do formulário (prevenir envio se inválido)
  const form = document.getElementById('form-cadastro');
  if(form) form.addEventListener('submit', function(ev){
    if(!form.checkValidity()){
      ev.preventDefault();
      form.reportValidity();
    } else {
      ev.preventDefault();
      alert('Formulário validado (demo). Substitua action por envio real se necessário.');
      form.reset();
    }
  });
});
