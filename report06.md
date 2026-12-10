\# Практикум 6. Сборка, зависимости и автоматический запуск проверок



\*\*Проект:\*\* TaskLite — мини-задачник.



\## 1. Повторяемая установка и запуск



Для управления командами проекта создан файл `package.json`.



Для фиксации конфигурации установки создан `package-lock.json`.



Используется Node.js версии 26.



Команды проекта:



\- `npm ci` — установка проекта по lockfile.

\- `npm test` — запуск автоматических тестов.

\- `npm run check` — проверка синтаксиса JavaScript.

\- `npm run ci` — единый запуск всех проверок.



\## 2. Автоматические проверки



Создан GitHub Actions workflow:



`.github/workflows/ci.yml`



Workflow называется `TaskLite CI`.



Автоматическая проверка запускается при:

\- push в main и feature-ветки;

\- создании Pull Request в main.



Используется Ubuntu и Node.js 26.



Этапы workflow:

1\. Получение исходного кода репозитория.

2\. Установка Node.js.

3\. Установка проекта командой `npm ci`.

4\. Проверка синтаксиса и запуск тестов командой `npm run ci`.



\## 3. Локальная проверка



Для проверки чистой установки выполнена команда:



```bash

npm ci

```



Результат:



```text

up to date, audited 1 package

found 0 vulnerabilities

```



Затем выполнена команда:



```bash

npm run ci

```



Фактический результат:



```text

✔ filter all returns every task

✔ filter active returns only unfinished tasks

✔ unknown filter throws an error

✔ filter active returns empty array when there are no tasks



ℹ tests 4

ℹ pass 4

ℹ fail 0

ℹ cancelled 0

ℹ skipped 0

```



Все четыре автоматических теста прошли успешно.



\## 4. Pull Request



Создана отдельная ветка:



`feature/ci`



Создан Pull Request:



\*\*PR #1 — ci: run checks on push and pull request\*\*



Ссылка:



https://github.com/zemcovmax/tasklite/pull/1



В Pull Request добавлены три файла:

\- `package.json`;

\- `package-lock.json`;

\- `.github/workflows/ci.yml`.



GitHub Actions успешно выполнил автоматические проверки. На странице Pull Request отображалось `2 checks passed`.



После успешной проверки Pull Request был объединён с веткой `main`.



\*\*Merge commit:\*\* `b349dfc`.



\## 5. Итог



В проекте TaskLite настроена повторяемая установка и автоматическая проверка.



Создан GitHub Actions workflow, который запускает настоящие проверки проекта при push и Pull Request.



Создан и успешно объединён Pull Request.



Все четыре автоматических теста проходят локально и в GitHub Actions.



\*\*Репозиторий:\*\* https://github.com/zemcovmax/tasklite



\*\*Pull Request:\*\* https://github.com/zemcovmax/tasklite/pull/1



\*\*Практикум 6 выполнен.\*\*

