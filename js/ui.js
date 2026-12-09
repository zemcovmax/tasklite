'use strict';

const STORAGE_KEY = 'tasklite_tasks';
const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const filterButtons = document.querySelectorAll('.filter-btn'); // Находим все кнопки сразу

let currentFilter = 'all'; // Текущий фильтр

// Функция загрузки задач
function loadTasks() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    try {
        const tasks = JSON.parse(raw);
        if (!Array.isArray(tasks)) throw new Error('Некорректный формат данных');
        return tasks.filter(task => task && typeof task.id === 'string' && typeof task.text === 'string' && typeof task.done === 'boolean');
    } catch (error) {
        alert('Ошибка загрузки задач. Данные были сброшены.');
        localStorage.removeItem(STORAGE_KEY);
        return [];
    }
}

function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask(text) {
    const tasks = loadTasks();
    tasks.push({ id: Date.now().toString(), text, done: false });
    saveTasks(tasks);
    render(); // Перерисовываем список после добавления
}

function toggleTask(id) {
    const tasks = loadTasks();
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.done = !task.done;
        saveTasks(tasks);
        render(); // Перерисовываем после изменения статуса
    }
}

function deleteTask(id) {
    const tasks = loadTasks();
    const updatedTasks = tasks.filter(task => task.id !== id);
    saveTasks(updatedTasks);
    render(); // Перерисовываем после удаления
}

// Функция создания одного элемента задачи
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

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-button';
    deleteButton.textContent = 'Удалить';
    deleteButton.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);
    return li;
}

// Функция рендера с фильтрацией
function render() {
    console.log('Рендер запущен, фильтр:', currentFilter); // Проверка работы рендера
    list.innerHTML = '';
    const tasks = loadTasks();

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'all') return true;
        if (currentFilter === 'active') return !task.done;
        if (currentFilter === 'done') return task.done;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = createTaskElement(task);
        list.appendChild(li);
    });
}

// Обработчик кликов по кнопкам фильтра
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Снимаем класс active со всех кнопок
        filterButtons.forEach(b => b.classList.remove('active'));
        // Ставим активной ту, на которую нажали
        btn.classList.add('active');
        // Меняем фильтр
        currentFilter = btn.dataset.filter;
        console.log('Кнопка нажата, фильтр стал:', currentFilter);
        render(); // Вызываем перерисовку списка
    });
});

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

// Запуск при открытии страницы
render();