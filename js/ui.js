const listContainer = document.getElementById("list-container");
const taskCount = document.getElementById("task-count");

export function showLoading() {

    listContainer.textContent = "Loading tasks...";

}

export function showError() {

    listContainer.textContent = "Unable to load tasks.";

}

export function renderTasks(tasks) {

    listContainer.innerHTML = "";

    if (tasks.length === 0) {

        listContainer.textContent = "No tasks available!";

    }

    tasks.forEach(function(task) {

        let li = document.createElement("li");

        li.dataset.id = task.id;

        li.textContent = task.title;

        if (task.completed) {

            li.classList.add("checked");

        }

        let span = document.createElement("span");

        span.textContent = "\u00d7";

        li.appendChild(span);

        listContainer.appendChild(li);

    });

    const completedTasks = tasks.filter(function(task) {

        return task.completed;

    }).length;


    taskCount.textContent =
        completedTasks + " of " + tasks.length + " completed";

}

export function showMessage(text) {

    document.getElementById("message").textContent = text;

}

export function clearMessage() {

    document.getElementById("message").textContent = "";

}
