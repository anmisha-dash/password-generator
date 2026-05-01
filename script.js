const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercase = 'abcdefghijklmnopqrstuvwxyz';
const numbers   = '0123456789';
const symbols   = '!@#$%^&*()_+-=[]{}|;:,.<>?';

function updateLength() {
  const val = document.getElementById('lengthSlider').value;
  document.getElementById('lengthVal').textContent = val;
}

function generatePassword() {
  const useUpper   = document.getElementById('uppercase').checked;
  const useLower   = document.getElementById('lowercase').checked;
  const useNumbers = document.getElementById('numbers').checked;
  const useSymbols = document.getElementById('symbols').checked;
  const length     = parseInt(document.getElementById('lengthSlider').value);

  let charset = '';
  if (useUpper)   charset += uppercase;
  if (useLower)   charset += lowercase;
  if (useNumbers) charset += numbers;
  if (useSymbols) charset += symbols;

  if (charset === '') {
    showToast('Please select at least one option!', '#D85A30');
    return;
  }

  let password = '';
  for (let i = 0; i < length; i++) {
    password += charset[Math.floor(Math.random() * charset.length)];
  }

  document.getElementById('passwordText').textContent = password;
  updateStrength(password, useUpper, useLower, useNumbers, useSymbols);
}

function updateStrength(password, upper, lower, nums, syms) {
  const fill  = document.getElementById('strengthFill');
  const label = document.getElementById('strengthLabel');
  const len   = password.length;
  const types = [upper, lower, nums, syms].filter(Boolean).length;

  let score = 0;
  if (len >= 8)  score++;
  if (len >= 12) score++;
  if (len >= 16) score++;
  if (types >= 2) score++;
  if (types >= 3) score++;
  if (types === 4) score++;

  if (score <= 2) {
    fill.style.width = '33%';
    fill.style.background = '#D85A30';
    label.style.color = '#D85A30';
    label.textContent = 'Weak';
  } else if (score <= 4) {
    fill.style.width = '66%';
    fill.style.background = '#BA7517';
    label.style.color = '#BA7517';
    label.textContent = 'Medium';
  } else {
    fill.style.width = '100%';
    fill.style.background = '#1D9E75';
    label.style.color = '#1D9E75';
    label.textContent = 'Strong';
  }
}

function copyPassword() {
  const text = document.getElementById('passwordText').textContent;
  if (text === 'Click Generate!') {
    showToast('Generate a password first!', '#D85A30');
    return;
  }
  navigator.clipboard.writeText(text).then(() => {
    showToast('✓ Password copied!', '#1D9E75');
  });
}

function showToast(msg, color) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.style.color = color;
  setTimeout(() => { toast.textContent = ''; }, 2500);
}