(() => {
  const area = document.querySelector('.container');
  if (!area) return;

  area.addEventListener('mousemove', e => {
    const rect = area.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const card = document.querySelector('.container > .profile');

    const bg = document.querySelector('.bg-img');
    if (bg) {
      bg.style.transform = `translate(${x * 6}px, ${y * 6}px) scale(1.02)`;
    }

    const av = document.querySelector('.avatar');
    if (av) av.style.transform = `rotateX(${y * 4}deg) rotateY(${x * 6}deg) translateZ(0)`;
  });

  area.addEventListener('mouseleave', () => {
    const bg = document.querySelector('.bg-img');
    if (bg) bg.style.transform = `scale(1.02)`;
    const av = document.querySelector('.avatar');
    if (av) av.style.transform = '';
  });
})();
