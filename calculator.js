
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
let currentInput = '';

function updateDisplay() {
  display.value = currentInput || '0';
}

function calculate() {
  try {
    currentInput = eval(currentInput).toString();
  } catch (err) {
    currentInput = 'Error';
  }
  updateDisplay();
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;

    if (value === '=') {
      calculate();
    } else if (button.id === 'clear') {
      currentInput = '';
      updateDisplay();
    } else {
      if (currentInput === 'Error') currentInput = '';
      currentInput += value;
      updateDisplay();
    }
  });
});

document.addEventListener('keydown', (e) => {
  const key = e.key;

  if (key.match(/[0-9+\-*/.]/)) {
    currentInput += key;
  } else if (key === 'Enter') {
    calculate();
  } else if (key.toLowerCase() === 'c') {
    currentInput = '';
  } else if (key === 'Backspace') {
    currentInput = currentInput.slice(0, -1);
  }

  updateDisplay();
});
