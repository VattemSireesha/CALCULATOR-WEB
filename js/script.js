// Simple calculator logic
const previousText = document.getElementById('previous');
const currentText = document.getElementById('current');
const buttons = document.querySelector('.buttons');

let current = '';
let previous = '';
let operation = null;

function updateDisplay(){
  currentText.textContent = current === '' ? '0' : current;
  previousText.textContent = previous + (operation ? ` ${operation}` : '');
}

function clearAll(){ current = ''; previous = ''; operation = null; }
function deleteLast(){ current = current.slice(0, -1); }

function appendNumber(num){
  if(num === '.' && current.includes('.')) return;
  if(num === '0' && current === '0') return; // avoid leading zeros
  current = current === '0' && num !== '.' ? num : current + num;
}

function chooseOperation(op){
  if(op === '%'){
    if(current === '') return;
    current = (parseFloat(current) / 100).toString();
    return;
  }
  if(current === '' && previous !== ''){
    operation = op;
    return;
  }
  if(current === '') return;
  if(previous !== ''){
    compute();
  }
  operation = op;
  previous = current;
  current = '';
}

function compute(){
  const prev = parseFloat(previous);
  const curr = parseFloat(current);
  if(isNaN(prev) || isNaN(curr)) return;
  let result;
  switch(operation){
    case '+': result = prev + curr; break;
    case '−': result = prev - curr; break;
    case '×': result = prev * curr; break;
    case '÷':
      if(curr === 0){ alert('Cannot divide by zero'); clearAll(); return; }
      result = prev / curr; break;
    default: return;
  }
  current = result.toString();
  operation = null;
  previous = '';
}

buttons.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if(!btn) return;
  const action = btn.dataset.action;
  const value = btn.textContent.trim();

  if(action === 'number'){
    appendNumber(value);
  } else if(action === 'operation'){
    chooseOperation(value);
  } else if(action === 'clear'){
    clearAll();
  } else if(action === 'delete'){
    deleteLast();
  } else if(action === 'equals'){
    compute();
  }
  updateDisplay();
});

// keyboard support
window.addEventListener('keydown', (e) => {
  if(e.key >= '0' && e.key <= '9') appendNumber(e.key);
  else if(e.key === '.') appendNumber('.');
  else if(e.key === 'Enter' || e.key === '=') { compute(); }
  else if(e.key === 'Backspace') deleteLast();
  else if(e.key === 'Escape') clearAll();
  else if(e.key === '+') chooseOperation('+');
  else if(e.key === '-') chooseOperation('−');
  else if(e.key === '*') chooseOperation('×');
  else if(e.key === '/') chooseOperation('÷');
  updateDisplay();
});

updateDisplay();
