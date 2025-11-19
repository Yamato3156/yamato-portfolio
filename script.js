// スクロールフェードイン
const cards = document.querySelectorAll('.card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });
cards.forEach(card => observer.observe(card));

// フォーム送信処理
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);

  fetch(form.action, {
    method: form.method,
    body: data,
    headers: { 'Accept': 'application/json' }
  }).then(response => {
    if (response.ok) {
      form.reset();
      const thankYou = document.getElementById('thank-you');
      thankYou.classList.add('visible');
    } else {
      alert('送信に失敗しました。もう一度お試しください。');
    }
  });
});