
'use strict';

const STORAGE_KEY = 'tasklite_tasks';
const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const filterButtons = document.querySelectorAll('.filter-btn');

let currentFilter = 'all';

// Создание кнопки удаления
function createDeleteButton(taskId) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'delete-button';
    button.textContent = 'Удалить';
    button.addEventListener('click', () => deleteTask(taskId));
    return button;
}

// Загрузка задач из localStorage
function loadTasks() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    try {
        const tasks = JSON.parse(raw);

        if (!Array.isArray(tasks)) {
            throw new Error('Некорректный формат данных');
        }

        return tasks.filter(task =>
            task &&
            typeof task.id === 'string' &&
            typeof task.text === 'string' &&
            typeof task.done === 'boolean'
        );
    } catch (error) {
        alert('Ошибка загрузки задач. Данные были сброшены.');
        localStorage.removeItem(STORAGE_KEY);
        return [];
    }
}

// Сохранение задач
function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Добавление задачи
function addTask(text) {
    const tasks = loadTasks();

    tasks.push({
        id: Date.now().toString(),
        text,
        done: false
    });

    saveTasks(tasks);
    render();
}

// Изменение статуса задачи
function toggleTask(id) {
    const tasks = loadTasks();
    const task = tasks.find(t => t.id === id);

    if (task) {
        task.done = !task.done;
        saveTasks(tasks);
        render();
    }
}

// Удаление задачи
function deleteTask(id) {
    const tasks = loadTasks();
    const updatedTasks = tasks.filter(task => task.id !== id);

    saveTasks(updatedTasks);
    render();
}

// Создание элемента задачи
function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = task.done ? 'done' : '';
    li.dataset.id = task.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => toggleTask(task.id));

    const span = document.createElement('span');
    span.textContent = task.text;

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(createDeleteButton(task.id));

    return li;
}

// Отображение задач с фильтрацией и пустым состоянием
function render() {
    list.innerHTML = '';

    const tasks = loadTasks();
    const filteredTasks = TaskUtils.filterTasks(tasks, currentFilter);

    if (filteredTasks.length === 0) {
        const emptyItem = document.createElement('li');

        emptyItem.className = 'empty-state';

        emptyItem.textContent = tasks.length === 0
            ? 'Пока задач нет. Добавьте первую задачу.'
            : 'В этом фильтре пока нет задач.';

        list.appendChild(emptyItem);
        return;
    }

    filteredTasks.forEach(task => {
        const li = createTaskElement(task);
        list.appendChild(li);
    });
}

// Обработка кнопок фильтра
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));

        btn.classList.add('active');
        currentFilter = btn.dataset.filter;

        render();
    });
});

// Обработка добавления задачи
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const text = input.value.trim();

    if (!text) {
        alert('Ошибка: введите название задачи!');
        input.focus();
        return;
    }

    addTask(text);
    input.value = '';
});

// Первый запуск приложения
render();
