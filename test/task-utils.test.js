'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { filterTasks } = require('../js/task-utils.js');

const tasks = [
    { id: '1', text: 'Учиться', done: false },
    { id: '2', text: 'Отдохнуть', done: true }
];

// Тест 1. Фильтр "Все" показывает все задачи.
test('filter all returns every task', () => {
    assert.deepEqual(filterTasks(tasks, 'all'), tasks);
});

// Тест 2. Фильтр "Активные" скрывает выполненные задачи.
test('filter active returns only unfinished tasks', () => {
    assert.deepEqual(
        filterTasks(tasks, 'active'),
        [{ id: '1', text: 'Учиться', done: false }]
    );
});

// Тест 3. Неизвестный фильтр должен вызвать ошибку.
test('unknown filter throws an error', () => {
    assert.throws(
        () => filterTasks(tasks, 'unknown'),
        TypeError
    );
});
// Тест 4. Пустой список задач.
test('filter active returns empty array when there are no tasks', () => {
    assert.deepEqual(filterTasks([], 'active'), []);
});