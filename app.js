document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) toggle.addEventListener('click', () => nav.classList.toggle('open'));

  document.querySelectorAll('.demo-form').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      alert('هذه واجهة HTML تجريبية فقط. لتسجيل البيانات فعليًا نحتاج إلى Backend وقاعدة بيانات.');
    });
  });

  document.querySelectorAll('[data-demo-action]').forEach(button => {
    button.addEventListener('click', () => {
      alert('الواجهة جاهزة. سيتم تفعيل هذه الوظيفة عند ربطها بالـ Backend وقاعدة البيانات.');
    });
  });

  document.querySelectorAll('[data-table-search]').forEach(input => {
    input.addEventListener('input', () => {
      const table = document.querySelector('.searchable-table tbody');
      if (!table) return;
      const term = input.value.trim().toLowerCase();
      table.querySelectorAll('tr').forEach(row => {
        row.hidden = !row.textContent.toLowerCase().includes(term);
      });
    });
  });
});
