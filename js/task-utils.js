'use strict';

function filterTasks(tasks, filter) {
    if (!Array.isArray(tasks)) {
        throw new TypeError('tasks must be an array');
    }

    if (filter === 'all') return tasks;
    if (filter === 'active') return tasks.filter(task => !task.done);
    if (filter === 'done') return tasks.filter(task => task.done);

    // Пока сохраняем старое поведение.
    // Позже тест покажет, почему его нужно исправить.
    return tasks;
}

const taskUtils = { filterTasks };

if (typeof module !== 'undefined' && module.exports) {
    module.exports = taskUtils;
} else {
    globalThis.TaskUtils = taskUtils;
}