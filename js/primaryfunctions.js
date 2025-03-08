import { tasksObject } from './main.js';
import { renderTasks, inputValidator } from './secondaryfunctions.js';

//Función primaria: Cargar tareas.
export async function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || []; // JSON y manejo de datos locales guardados.
    setTimeout(() => {
        tasksObject.tasks = savedTasks;
        savedTasks.forEach(task => renderTasks(task));
        console.log(tasksObject.tasks); // Este console.log es solo para efectos de testeo y validación backend.
    }, 2000);
};

//Función primaria: Agregar tareas.
export async function addTasks() {

    const taskTitle = document.getElementById('taskTitle');
    const taskDueDate = document.getElementById('taskDueDate');
    const alertTitle = document.getElementById('alertTitle');
    const alertDueDate = document.getElementById('alertDueDate');

    alertTitle.textContent = '';
    alertDueDate.textContent = '';

    try {
        await Promise.all([
            inputValidator(taskTitle.value.trim()),
            inputValidator(taskDueDate.value)
        ]);
        
        alertTitle.textContent = '';
        alertDueDate.textContent = '';
        
        const newTask = {
            id: Date.now(),
            title: taskTitle.value.trim(),
            creationDate: new Date().toLocaleDateString(),
            dueDate: new Date(taskDueDate.value + "T00:00:00").toLocaleDateString(),
            status: 'Pendiente',
        };

        tasksObject.tasks.push(newTask);
        renderTasks(newTask);
        
        taskTitle.value = '';
        taskDueDate.value = '';

    } catch (error) {
        if (!taskTitle.value.trim()) {alertTitle.textContent = error};
        if (!taskDueDate.value) {alertDueDate.textContent = error};
    }
};

//Función primaria: Guardar tareas.
export async function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasksObject.tasks)); // Se guarda en JSON en localstorage.
};