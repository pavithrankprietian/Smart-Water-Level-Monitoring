const CAPACITY = 1000;
let level = 65;
const waterFill = document.getElementById('waterFill');
const levelText = document.getElementById('levelText');
const levelState = document.getElementById('levelState');
const litres = document.getElementById('litres');
const volumeMetric = document.getElementById('volumeMetric');
const alertBox = document.getElementById('alertBox');
const updated = document.getElementById('updated');

function render() {
  const volume = Math.round(CAPACITY * level / 100);
  waterFill.style.height = `${level}%`;
  levelText.textContent = `${level}%`;
  litres.textContent = `${volume} L`;
  volumeMetric.textContent = `${volume} L`;
  updated.textContent = new Date().toLocaleTimeString();
  alertBox.className = 'alert';
  if (level < 25) {
    levelState.textContent = 'Low';
    levelState.style.background = '#fff0ee';
    levelState.style.color = '#a33d30';
    alertBox.classList.add('danger');
    alertBox.querySelector('strong').textContent = 'Low water level';
    alertBox.querySelector('p').textContent = 'Please check the tank and plan to refill it.';
    alertBox.querySelector('span').textContent = '!';
  } else if (level > 90) {
    levelState.textContent = 'High';
    levelState.style.background = '#fff7e8';
    levelState.style.color = '#8a5a08';
    alertBox.classList.add('warning');
    alertBox.querySelector('strong').textContent = 'Tank is nearly full';
    alertBox.querySelector('p').textContent = 'Check the inlet to prevent overflow.';
    alertBox.querySelector('span').textContent = '!';
  } else {
    levelState.textContent = 'Normal';
    levelState.style.background = '#e8f8ef';
    levelState.style.color = '#238153';
    alertBox.querySelector('strong').textContent = 'Tank level is normal';
    alertBox.querySelector('p').textContent = 'No action is needed right now.';
    alertBox.querySelector('span').textContent = '✓';
  }
}
document.getElementById('simulateBtn').addEventListener('click', () => {
  level = Math.max(5, Math.min(100, level + (Math.random() > 0.5 ? 10 : -15)));
  render();
});
document.getElementById('resetBtn').addEventListener('click', () => { level = 65; render(); });
render();
