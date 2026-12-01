const moodButton = document.querySelector('.mood-button');
const moodMenu = document.querySelector('#mood-menu');
const moodLabel = document.querySelector('.mood-label');
const moods = { night: 'Night mode', dawn: 'Dawn mode', ember: 'Ember mode' };

moodButton.addEventListener('click', () => {
  const open = moodButton.getAttribute('aria-expanded') === 'true';
  moodButton.setAttribute('aria-expanded', String(!open));
  moodMenu.hidden = open;
});

document.querySelectorAll('[data-mood-choice]').forEach((button) => {
  button.addEventListener('click', () => {
    const mood = button.dataset.moodChoice;
    document.body.dataset.mood = mood;
    moodLabel.textContent = moods[mood];
    moodMenu.hidden = true;
    moodButton.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.mood-button, .mood-menu')) {
    moodMenu.hidden = true;
    moodButton.setAttribute('aria-expanded', 'false');
  }
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.left = `${event.clientX}px`;
  ripple.style.top = `${event.clientY}px`;
  document.body.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 850);
  for (let i = 0; i < 6; i += 1) {
    const spark = document.createElement('span');
    spark.className = 'spark';
    spark.style.left = `${event.clientX}px`;
    spark.style.top = `${event.clientY}px`;
    spark.style.setProperty('--dx', `${Math.cos(i * Math.PI / 3) * 42}px`);
    spark.style.setProperty('--dy', `${Math.sin(i * Math.PI / 3) * 42}px`);
    document.body.appendChild(spark);
    window.setTimeout(() => spark.remove(), 850);
  }
});
