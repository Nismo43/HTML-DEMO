// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  
  // ========== 1. LIVE CLOCK (Updates every second) ==========
  function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-GB', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
    
    const clockElem = document.getElementById('liveClock');
    const localJsClock = document.getElementById('jsLocalClock');
    
    if (clockElem) clockElem.textContent = timeString;
    if (localJsClock) localJsClock.textContent = timeString;
  }
  
  updateClock();
  setInterval(updateClock, 1000);

  // ========== 2. HTML SECTION: Greeting Button Demo ==========
  const greetBtn = document.getElementById('htmlGreetBtn');
  const nameInput = document.getElementById('demoName');
  const greetOutput = document.getElementById('greetOutput');
  
  if (greetBtn && nameInput && greetOutput) {
    greetBtn.addEventListener('click', function() {
      let userName = nameInput.value.trim();
      if (userName === "") {
        userName = "Guest";
      }
      greetOutput.innerHTML = `👋 Hello ${escapeHtml(userName)}, welcome to HTML demo! (interactive form handling)`;
    });
    
    nameInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        greetBtn.click();
      }
    });
  }

  // ========== 3. CSS SECTION: Toggle Theme Accent ==========
  const toggleBtn = document.getElementById('colorToggleBtn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function() {
      const demoBoxes = document.querySelectorAll('.demo-box');
      let toggledColor = false;
      
      demoBoxes.forEach(box => {
        if (box.style.backgroundColor === 'rgb(255, 241, 229)' || box.style.backgroundColor === '#fff1e5') {
          box.style.backgroundColor = '';
          box.style.borderLeftColor = '#3b82f6';
        } else {
          box.style.backgroundColor = '#fff1e5';
          box.style.borderLeftColor = '#f97316';
          toggledColor = true;
        }
      });
      
      showToast(toggledColor ? '✨ Theme accent changed to warm tone!' : '✨ Theme accent reset to blue!');
    });
  }

  // ========== 4. JAVASCRIPT SECTION: To-Do List ==========
  const todoInput = document.getElementById('todoInput');
  const addTodoBtn = document.getElementById('addTodoBtn');
  const todoList = document.getElementById('todoList');
  
  function createTodoItem(taskText) {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.innerHTML = `
      <span><i class="far fa-circle me-2" style="color:#3b82f6;"></i>${escapeHtml(taskText)}</span>
      <i class="fas fa-trash-alt text-danger delete-todo" style="cursor:pointer; transition: all 0.2s;"></i>
    `;
    
    const deleteIcon = li.querySelector('.delete-todo');
    deleteIcon.addEventListener('click', function(e) {
      e.stopPropagation();
      li.style.opacity = '0';
      setTimeout(() => li.remove(), 200);
      showToast('Task deleted');
    });
    
    li.addEventListener('click', function(e) {
      if (e.target.classList.contains('delete-todo')) return;
      const circleIcon = li.querySelector('.fa-circle');
      if (circleIcon) {
        circleIcon.className = 'far fa-check-circle me-2';
        circleIcon.style.color = '#10b981';
        li.style.textDecoration = 'line-through';
        li.style.opacity = '0.7';
        showToast('Task completed! ✅');
      }
    });
    
    return li;
  }
  
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
  
  if (addTodoBtn && todoInput && todoList) {
    addTodoBtn.addEventListener('click', function() {
      let task = todoInput.value.trim();
      if (task === "") {
        task = "📝 New task (JS demo)";
      }
      const newItem = createTodoItem(task);
      todoList.appendChild(newItem);
      todoInput.value = "";
      showToast('Task added!');
    });
    
    todoInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        addTodoBtn.click();
      }
    });
  }
  
  if (todoList) {
    todoList.addEventListener('click', function(e) {
      if (e.target && e.target.classList.contains('delete-todo')) {
        const li = e.target.closest('li');
        if (li) {
          li.style.opacity = '0';
          setTimeout(() => li.remove(), 200);
          showToast('Task removed');
        }
      }
    });
  }
  
  function bindInitialDeletes() {
    document.querySelectorAll('#todoList .delete-todo').forEach(icon => {
      icon.addEventListener('click', function(e) {
        e.stopPropagation();
        const li = this.closest('li');
        if (li) {
          li.style.opacity = '0';
          setTimeout(() => li.remove(), 200);
          showToast('Task removed');
        }
      });
    });
  }
  bindInitialDeletes();

  // ========== 5. HELPER: Toast Notification ==========
  function showToast(message) {
    const existingToast = document.querySelector('.toast-notif');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast-notif';
    toast.innerHTML = `<i class="fas fa-info-circle me-1"></i> ${message}`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  }
  
  // Smooth scroll for anchor links (if any)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== "#") {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
  
  console.log('✅ ePortfolio ready — Samrat Bimali');
});