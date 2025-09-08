const prices = {
  rainbow: 300,
  chocolate: 200,
  redVelvet: 250,
  blackForest: 350
};

document.getElementById('btnCalculate').addEventListener('click', () => {
  const qtyRainbow = parseInt(document.getElementById('qtyRainbow').value) || 0;
  const qtyChocolate = parseInt(document.getElementById('qtyChocolate').value) || 0;
  const qtyRedVelvet = parseInt(document.getElementById('qtyRedVelvet').value) || 0;
  const qtyBlackForest = parseInt(document.getElementById('qtyBlackForest').value) || 0;

  const total = (qtyRainbow * prices.rainbow) +
                (qtyChocolate * prices.chocolate) +
                (qtyRedVelvet * prices.redVelvet) +
                (qtyBlackForest * prices.blackForest);

  document.getElementById('totalPrice').textContent = total;
});
