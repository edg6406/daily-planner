document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('task-form');
  const tasksList = document.getElementById('tasks-list');

  form.addEventListener('submit', event => {
    event.preventDefault();

    // Получить значения полей
    const titleInput = form['task-title'];
    const descInput = form['task-desc'];
    const title = titleInput.value.trim();
    const desc = descInput.value.trim();

    if (!title) {
      titleInput.focus();
      return; // поле "Название задачи" обязательно
    }

    // Создание карточки задачи
    const taskCard = document.createElement('article');
    taskCard.className = 'task-card';

    const taskInfo = document.createElement('div');
    taskInfo.className = 'task-info';

    const taskTitle = document.createElement('h2');
    taskTitle.className = 'task-title';
    taskTitle.textContent = title;

    taskInfo.appendChild(taskTitle);

    if (desc) {
      const taskDesc = document.createElement('p');
      taskDesc.className = 'task-desc';
      taskDesc.textContent = desc;
      taskInfo.appendChild(taskDesc);
    }

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Удалить';

    deleteBtn.addEventListener('click', () => {
      tasksList.removeChild(taskCard);
    });

    taskCard.appendChild(taskInfo);
    taskCard.appendChild(deleteBtn);

    tasksList.appendChild(taskCard);

    // Сброс формы после добавления
    form.reset();
    titleInput.focus();
  });
});
