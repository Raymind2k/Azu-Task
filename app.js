const starterTasks = [
  { id: 1, text: 'Create a GitHub repository', done: true },
  { id: 2, text: 'Connect the repository to Azure Static Web Apps', done: false },
  { id: 3, text: 'Deploy the first version', done: false }
];

const storageKey = 'azure-task-board-tasks';
const taskList = document.getElementById('taskList');
const taskInput = document.getElementById('taskInput');
const formMessage = document.getElementById('formMessage');
const doneCount = document.getElementById('doneCount');
const clearDoneButton = document.getElementById('clearDoneButton');

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved) ? saved : starterTasks;
  } catch {
    return starterTasks;
  }
}

let tasks = loadTasks();

function saveTasks() {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = '';
  const completed = tasks.filter(task => task.done).length;
  doneCount.textContent = completed;
  clearDoneButton.disabled = completed === 0;

  if (tasks.length === 0) {
    taskList.innerHTML = '<li class="empty-state">Your board is clear. Add a task to start planning.</li>';
    return;
  }

  tasks.forEach(task => {
    const item = document.createElement('li');
    item.className = `task-item${task.done ? ' done' : ''}`;
    item.innerHTML = `<input id="task-${task.id}" type="checkbox" ${task.done ? 'checked' : ''} /><label for="task-${task.id}"></label><button class="delete-button" type="button" aria-label="Delete task">×</button>`;
    item.querySelector('label').textContent = task.text;
    item.querySelector('input').addEventListener('change', () => {
      task.done = !task.done;
      saveTasks();
      renderTasks();
    });
    item.querySelector('.delete-button').addEventListener('click', () => {
      tasks = tasks.filter(currentTask => currentTask.id !== task.id);
      saveTasks();
      renderTasks();
    });
    taskList.appendChild(item);
  });
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    formMessage.textContent = 'Type a task before adding it.';
    taskInput.focus();
    return;
  }
  tasks.unshift({ id: Date.now(), text, done: false });
  taskInput.value = '';
  formMessage.textContent = '';
  saveTasks();
  renderTasks();
  taskInput.focus();
}

document.getElementById('addButton').addEventListener('click', addTask);
taskInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') addTask();
});
clearDoneButton.addEventListener('click', () => {
  tasks = tasks.filter(task => !task.done);
  saveTasks();
  renderTasks();
});

renderTasks();
