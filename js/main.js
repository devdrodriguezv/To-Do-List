// Se crea objeto porque las importaciones son solo de lectura.
// No se pueden reasignar pero sí se puede modificar su contenido.

export const tasksObject = {
    tasks: []
};

import { addTasks, saveTasks, loadTasks} from './primaryfunctions.js';

document.addEventListener('DOMContentLoaded', async () => {
    await loadTasks();
    document.querySelector('form').addEventListener('submit', async (event) => {
        event.preventDefault();
        await addTasks();
        saveTasks();
    });
});