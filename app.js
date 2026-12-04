const input = document.getElementById('task');
const list = document.getElementById('tasks');
const message = document.getElementById('message');
let tasks = [];
try {
  const saved = JSON.parse(localStorage.getItem('tasks') || '[]');
  if (Array.isArray(saved)) {
    tasks = saved.filter(t => t && typeof t.text === 'string'
      && typeof t.done === 'boolean');
  }
} catch {
  message.textContent = 'Збережені дані пошкоджені. Створено новий список.';
}
function render() {
  list.replaceChildren();
  tasks.forEach((task, index) => {
    const item = document.createElement('li');
    const text = document.createElement('span');
    text.textContent = task.text;
    if (task.done) text.className = 'done';
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = task.done;
    check.setAttribute('aria-label', 'Виконано: ' + task.text);
    check.onchange = () => {
      task.done = check.checked;
      save();
    };
    const remove = document.createElement('button');
    remove.textContent = 'Видалити';
    remove.onclick = () => {
      tasks.splice(index, 1);
      save();
      message.textContent = 'Справу видалено.';
    };
    item.append(check, text, remove);
    list.append(item);
  });
  const done = tasks.filter(t => t.done).length;
  document.getElementById('count').textContent =
    'Виконано: ' + done + ' із ' + tasks.length;
}
function save() {
  try {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  } catch {
    message.textContent = 'Не вдалося зберегти дані у браузері.';
  }
  render();
}
document.getElementById('add').onsubmit = event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    message.textContent = 'Введіть назву справи.';
    input.focus();
    return;
  }
  tasks.push({ text, done: false });
  input.value = '';
  save();
  message.textContent = 'Справу додано.';
  input.focus();
};
render();
