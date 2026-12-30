// DOM hooks (using js- classes only so CSS stays separate)
const themeBtn = document.querySelector('.js-theme-btn');
const menuBtn = document.querySelector('.js-menu-btn');
const navMenu = document.querySelector('.js-nav-menu');
const navLinks = document.querySelectorAll('.js-nav-link');

const countDisplay = document.querySelector('.js-count-display');
const countMsg = document.querySelector('.js-count-msg');
const incBtn = document.querySelector('.js-inc-btn');
const decBtn = document.querySelector('.js-dec-btn');
const resetBtn = document.querySelector('.js-reset-btn');

const noteForm = document.querySelector('.js-note-form');
const noteInput = document.querySelector('.js-note-input');
const noteError = document.querySelector('.js-note-error');
const charCount = document.querySelector('.js-char-count');
const emptyMsg = document.querySelector('.js-empty-msg');
const noteList = document.querySelector('.js-note-list');
const noteTotal = document.querySelector('.js-note-total');

const faqItems = document.querySelectorAll('.js-faq-item');

// App state
const MAX_COUNT = 10;
const THEME_KEY = 'studydesk-theme';

let isDarkMode = false;
let currentCount = 0;
let totalNotes = 0;

// --- 1. Dark Mode (with localStorage) ---

function updateThemeUI() {
  document.body.classList.toggle('is-dark', isDarkMode);
  themeBtn.textContent = isDarkMode ? 'Light Mode' : 'Dark Mode';
  themeBtn.setAttribute('aria-pressed', String(isDarkMode));
}

function loadSavedTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'dark') {
    isDarkMode = true;
  }
  updateThemeUI();
}

function handleThemeToggle() {
  isDarkMode = !isDarkMode;
  localStorage.setItem(THEME_KEY, isDarkMode ? 'dark' : 'light');
  updateThemeUI();
}

themeBtn.addEventListener('click', handleThemeToggle);

// --- 2. Mobile Menu Toggle ---

function toggleMenu() {
  const isOpen = navMenu.classList.toggle('is-open');
  menuBtn.classList.toggle('is-open', isOpen);
  menuBtn.setAttribute('aria-expanded', String(isOpen));
}

function closeMenu() {
  navMenu.classList.remove('is-open');
  menuBtn.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.addEventListener('click', toggleMenu);
navLinks.forEach(function (link) {
  link.addEventListener('click', closeMenu);
});

// --- 3. Study Round Counter ---

function updateCounterUI() {
  countDisplay.textContent = currentCount;

  if (currentCount === 0) {
    countMsg.textContent = 'Click +1 whenever you finish a study round.';
    countMsg.classList.remove('is-limit');
    incBtn.disabled = false;
  } else if (currentCount < MAX_COUNT) {
    const left = MAX_COUNT - currentCount;
    countMsg.textContent = 'Keep going, ' + left + ' more to reach today\'s target.';
    countMsg.classList.remove('is-limit');
    incBtn.disabled = false;
  } else {
    countMsg.textContent = 'Nice! You reached the target of ' + MAX_COUNT + ' rounds.';
    countMsg.classList.add('is-limit');
    incBtn.disabled = true;
  }
}

function increaseCount() {
  if (currentCount < MAX_COUNT) {
    currentCount += 1;
    updateCounterUI();
  }
}

function decreaseCount() {
  // don't go below zero
  if (currentCount > 0) {
    currentCount -= 1;
    updateCounterUI();
  }
}

function resetCount() {
  currentCount = 0;
  updateCounterUI();
}

incBtn.addEventListener('click', increaseCount);
decBtn.addEventListener('click', decreaseCount);
resetBtn.addEventListener('click', resetCount);

// --- 4. Quick Notes (using createElement + textContent only) ---

function updateNoteSummary() {
  noteTotal.textContent = 'Total: ' + totalNotes;
  if (totalNotes === 0) {
    emptyMsg.classList.remove('is-hidden');
  } else {
    emptyMsg.classList.add('is-hidden');
  }
}

function createNoteElement(text) {
  const li = document.createElement('li');
  li.className = 'note-item';

  const span = document.createElement('span');
  span.className = 'note-text';
  span.textContent = text;

  const btnGroup = document.createElement('div');
  btnGroup.className = 'note-btns';

  const doneBtn = document.createElement('button');
  doneBtn.type = 'button';
  doneBtn.className = 'btn-small';
  doneBtn.textContent = 'Done';

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'btn-small btn-delete';
  deleteBtn.textContent = 'Delete';

  function toggleDone() {
    const done = li.classList.toggle('is-done');
    doneBtn.textContent = done ? 'Undo' : 'Done';
  }

  function removeNote() {
    li.remove();
    totalNotes -= 1;
    updateNoteSummary();
  }

  span.addEventListener('click', toggleDone);
  doneBtn.addEventListener('click', toggleDone);
  deleteBtn.addEventListener('click', removeNote);

  btnGroup.appendChild(doneBtn);
  btnGroup.appendChild(deleteBtn);
  li.appendChild(span);
  li.appendChild(btnGroup);

  return li;
}

function handleNoteSubmit(event) {
  event.preventDefault();
  const text = noteInput.value.trim();

  if (text === '') {
    noteError.classList.remove('is-hidden');
    return;
  }

  noteError.classList.add('is-hidden');
  const noteNode = createNoteElement(text);
  noteList.appendChild(noteNode);

  totalNotes += 1;
  noteInput.value = '';
  charCount.textContent = '0 / 80';
  updateNoteSummary();
}

function handleNoteTyping() {
  const length = noteInput.value.length;
  charCount.textContent = length + ' / 80';

  if (noteInput.value.trim() !== '') {
    noteError.classList.add('is-hidden');
  }
}

noteForm.addEventListener('submit', handleNoteSubmit);
noteInput.addEventListener('input', handleNoteTyping);

// --- 5. FAQ Accordion ---

function setupFaq() {
  faqItems.forEach(function (item) {
    const btn = item.querySelector('.js-faq-btn');
    const sign = item.querySelector('.js-faq-sign');

    btn.addEventListener('click', function () {
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
      sign.textContent = isOpen ? '-' : '+';
    });
  });
}

// Run initial setup when page loads
document.addEventListener('DOMContentLoaded', function () {
  loadSavedTheme();
  updateCounterUI();
  updateNoteSummary();
  setupFaq();
});
