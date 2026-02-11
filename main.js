let tasks = [];
let currentFilter = 'all';

function addTask(task) {
  tasks.push({ 
    id: Date.now() + Math.random(), 
    task: task, 
    completed: false,
    createdAt: new Date().toISOString()
  });
}

function completeTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) task.completed = !task.completed;
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
}

function clearCompletedTasks() {
  tasks = tasks.filter(t => !t.completed);
}

function getFilteredTasks() {
  if (currentFilter === 'active') return tasks.filter(t => !t.completed);
  if (currentFilter === 'completed') return tasks.filter(t => t.completed);
  return tasks;
}

function saveToLocalStorage() {
  localStorage.setItem('luxTodoTasks', JSON.stringify(tasks));
  showTemporaryMessage('✓ yadda saxlanıldı');
}

function loadFromLocalStorage() {
  const stored = localStorage.getItem('luxTodoTasks');
  if (stored) {
    tasks = JSON.parse(stored);
    showTemporaryMessage('📂 yükləndi');
  }
}

function showTemporaryMessage(msg) {
  const footer = document.querySelector('.todo-footer');
  const msgEl = document.createElement('span');
  msgEl.textContent = msg;
  msgEl.style.cssText = 'background:#0f2b4b; color:white; padding:0.3rem 1rem; border-radius:60px; font-size:0.75rem; animation:fadeOut 2s forwards;';
  footer.prepend(msgEl);
  setTimeout(() => msgEl.remove(), 2000);
}

function displayTasks() {
  const taskList = document.getElementById('taskList');
  const taskCountSpan = document.getElementById('taskCount');
  const headerStats = document.getElementById('headerStats');
  
  const filtered = getFilteredTasks();
  
  taskList.innerHTML = '';

  if (filtered.length === 0) {
    const emptyLi = document.createElement('li');
    emptyLi.style.cssText = 'justify-content: center; color: #5f7d9c; font-style: italic; background: rgba(255,255,255,0.6);';
    emptyLi.textContent = currentFilter === 'all' ? '✨ heç bir tapşırıq yoxdur' : 
                         currentFilter === 'active' ? '🎯 aktiv tapşırıq yoxdur' : '✅ tamamlanmış tapşırıq yoxdur';
    taskList.appendChild(emptyLi);
  } else {
    filtered.forEach(task => {
      const li = document.createElement('li');
      
      const contentDiv = document.createElement('div');
      contentDiv.className = 'task-content';
      
      const checkSpan = document.createElement('span');
      checkSpan.className = `task-check ${task.completed ? 'completed-check' : ''}`;
      checkSpan.textContent = task.completed ? '✓' : '';
      checkSpan.dataset.id = task.id;
      
      const textSpan = document.createElement('span');
      textSpan.className = `task-text ${task.completed ? 'completed' : ''}`;
      textSpan.textContent = task.task;
      
      contentDiv.appendChild(checkSpan);
      contentDiv.appendChild(textSpan);
      
      const actionsDiv = document.createElement('div');
      actionsDiv.className = 'task-actions';
      
      const completeBtn = document.createElement('button');
      completeBtn.className = 'action-btn complete-action';
      completeBtn.textContent = task.completed ? '↩ geri' : '✓ tamamla';
      completeBtn.dataset.id = task.id;
      
      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'action-btn delete-action';
      deleteBtn.textContent = '✕ sil';
      deleteBtn.dataset.id = task.id;
      
      actionsDiv.appendChild(completeBtn);
      actionsDiv.appendChild(deleteBtn);
      
      li.appendChild(contentDiv);
      li.appendChild(actionsDiv);
      taskList.appendChild(li);
    });
  }

  const total = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  const activeCount = total - completedCount;
  
  taskCountSpan.textContent = `${total} tapşırıq · ${activeCount} aktiv, ${completedCount} tamamlanmış`;
  headerStats.textContent = `📊 ${completedCount}/${total} tamamlandı`;
  
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === currentFilter);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  addTask('Interaktiv todo yarat');
  addTask('CSS animasiyaları əlavə et');
  addTask('Filter sistemi qur');
  tasks[1].completed = true;
  displayTasks();

  document.getElementById('addTaskButton').addEventListener('click', () => {
    const input = document.getElementById('taskInput');
    if (input.value.trim()) {
      addTask(input.value.trim());
      displayTasks();
      input.value = '';
    }
    input.focus();
  });

  document.getElementById('taskInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') document.getElementById('addTaskButton').click();
  });

  document.getElementById('taskList').addEventListener('click', (e) => {
    const target = e.target;
    
    if (target.classList.contains('task-check') || target.classList.contains('complete-action')) {
      const btn = target.classList.contains('task-check') ? target : target;
      const id = parseFloat(btn.dataset.id);
      completeTask(id);
      displayTasks();
    }
    
    if (target.classList.contains('delete-action')) {
      const id = parseFloat(target.dataset.id);
      deleteTask(id);
      displayTasks();
    }
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      displayTasks();
    });
  });

  document.getElementById('clearCompletedBtn').addEventListener('click', () => {
    clearCompletedTasks();
    displayTasks();
  });

  document.getElementById('saveToLocalStorageBtn').addEventListener('click', saveToLocalStorage);
  document.getElementById('loadFromLocalStorageBtn').addEventListener('click', () => {
    loadFromLocalStorage();
    displayTasks();
  });
});