if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js');
  });
}

const pointsInput = document.getElementById('points');
const costInput = document.getElementById('cost');
const pointsValue = document.getElementById('points-value');


function updatePointsValue() {
  const points = parseFloat(pointsInput.value);
  const cost = parseFloat(costInput.value);
  let value = 0;
  if (points > 0 && cost > 0) {
    value = (cost / points) * 100; // value in cents
  }
  pointsValue.textContent = value > 0 ? `${value.toFixed(3)}¢` : '0¢';
}

pointsInput.addEventListener('input', updatePointsValue);
costInput.addEventListener('input', updatePointsValue);
