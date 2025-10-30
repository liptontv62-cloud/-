// Ждем загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('taskForm');
    const tasksList = document.getElementById('tasksList');
    const titleInput = document.getElementById('taskTitle');
    const descInput = document.getElementById('taskDesc');

    // Обработчик добавления задачи
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = titleInput.value.trim();
        if (!title) {
            alert('Название задачи обязательно!');
            titleInput.focus();
            return;
        }
        
        const description = descInput.value.trim();
        
        // Создаем HTML для карточки
        const taskHtml = `
            <div class="task-card" role="listitem">
                <div class="task-title">${title}</div>
                ${description ? `<div class="task-description">${description}</div>` : ''}
                <button class="delete-btn" aria-label="Удалить задачу">Удалить</button>
            </div>
        `;
        
        // Добавляем в список
        tasksList.insertAdjacentHTML('beforeend', taskHtml);
        
        // Добавляем класс для анимации (исправленный вариант)
        const newCard = tasksList.lastElementChild;
        newCard.style.opacity = '0';
        newCard.offsetHeight; // Trigger reflow
        newCard.style.animation = 'fadeIn 0.3s ease forwards';
        
        // Очищаем форму
        form.reset();
    });
    
    // Обработчик удаления (event delegation)
    tasksList.addEventListener('click', function(e) {
        if (e.target.classList.contains('delete-btn')) {
            e.target.closest('.task-card').remove();
        }
    });
});