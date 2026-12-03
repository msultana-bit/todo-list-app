import { getTasks } from "./api.js";
import {
    renderTasks,
    showLoading,
    showError,
    showMessage,
    clearMessage
} from "./ui.js";

let tasks = [];
const taskForm = document.getElementById("task-form");
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

async function startApp() {
    showLoading();
    try {
        tasks = await getTasks();
        renderTasks(tasks);
    }
    catch (error) {
        showError();
        console.log(error.message);
    }
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const taskTitle = inputBox.value.trim();

    if (taskTitle === "") {
        showMessage("You must write something!");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: taskTitle,
        completed: false
    };

    tasks.push(newTask);
    renderTasks(tasks);
    inputBox.value = "";
    clearMessage();
});

listContainer.addEventListener("click", function(event) {
    const clickedElement = event.target;
    
    if (clickedElement.tagName === "SPAN") {
        const li = clickedElement.parentElement;
        const taskId = li.dataset.id;
        tasks = tasks.filter(function(task) {
            return String(task.id) !== taskId;
        });
    }

    else if (clickedElement.tagName === "LI") {
        const taskId = clickedElement.dataset.id;

        tasks = tasks.map(function(task) {
            if (String(task.id) === taskId) {
                task.completed = !task.completed;
            }
            return task;
        });
    }

    renderTasks(tasks);
    clearMessage();
});
startApp();
