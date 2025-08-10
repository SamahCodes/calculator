(() => {
  const mainDisplayEl = document.getElementById('mainDisplay');
  const subDisplayEl = document.getElementById('subDisplay');
  const buttons = document.querySelectorAll('.btn');

  let currentInput = '0';
  let previousInput = null;
  let operation = null;
  let resultDisplayed = false;

  function updateDisplay() {
    mainDisplayEl.textContent = currentInput;
    if (previousInput !== null && operation !== null && !resultDisplayed) {
      subDisplayEl.textContent = `${previousInput} ${getOperatorSymbol(operation)}`;
    } else {
      subDisplayEl.textContent = '';
    }
  }

  function getOperatorSymbol(op) {
    switch (op) {
      case 'add': return '+';
      case 'subtract': return '−';
      case 'multiply': return '×';
      case 'divide': return '÷';
      default: return '';
    }
  }

  function clear() {
    currentInput = '0';
    previousInput = null;
    operation = null;
    resultDisplayed = false;
    updateDisplay();
  }

  function inputNumber(num) {
    if (resultDisplayed) {
      currentInput = (num === '.') ? '0.' : num;
      resultDisplayed = false;
    } else if (currentInput === '0' && num !== '.') {
      currentInput = num;
    } else {
      if (num === '.' && currentInput.includes('.')) return;
      currentInput += num;
    }
    updateDisplay();
  }

  function toggleNegate() {
    if (currentInput === '0') return;
    currentInput = currentInput.startsWith('-') ? currentInput.slice(1) : '-' + currentInput;
    updateDisplay();
  }

  function inputPercent() {
    let num = parseFloat(currentInput);
    if (isNaN(num)) return;
    currentInput = (num / 100).toString();
    updateDisplay();
  }

  function operate() {
    let prev = parseFloat(previousInput);
    let curr = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(curr)) return;

    let res;
    switch (operation) {
      case 'add': res = prev + curr; break;
      case 'subtract': res = prev - curr; break;
      case 'multiply': res = prev * curr; break;
      case 'divide':
        if (curr === 0) {
          currentInput = 'Error';
          updateDisplay();
          previousInput = null;
          operation = null;
          resultDisplayed = true;
          return;
        }
        res = prev / curr;
        break;
      default: return;
    }

    currentInput = res.toString();
    previousInput = null;
    operation = null;
    resultDisplayed = true;
    updateDisplay();
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.number) {
        const num = btn.dataset.number === 'decimal' ? '.' : btn.dataset.number;
        inputNumber(num);
        return;
      }

      if (btn.dataset.action) {
        const action = btn.dataset.action;
        switch (action) {
          case 'clear':
            clear();
            break;
          case 'negate':
            toggleNegate();
            break;
          case 'percent':
            inputPercent();
            break;
          case 'add':
          case 'subtract':
          case 'multiply':
          case 'divide':
            if (operation && !resultDisplayed) {
              operate();
            }
            previousInput = currentInput;
            currentInput = '0';
            operation = action;
            resultDisplayed = false;
            updateDisplay();
            break;
          case 'equals':
            if (operation !== null) {
              operate();
            }
            break;
        }
      }
    });
  });

  clear(); // initialize
})();
