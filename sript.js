
let tasksData = {};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const modal = document.querySelector(".modal");

const columns = [todo, progress, done];

let dragElement = null;


// FUNCTION TO CREATE TASK

function createTask(title, desc) {

    const task = document.createElement("div");
    task.setAttribute("draggable", "true");
    task.classList.add("task");

    const heading = document.createElement("h2");
    heading.textContent = title;

    const description = document.createElement("p");
    description.textContent = desc;

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("task-dlt-btn");
    deleteBtn.textContent = "Delete";

    task.append(heading, description, deleteBtn);


    // DRAG EVENT

    task.addEventListener("dragstart", () => {
        dragElement = task;
    });

    task.addEventListener("dragend", () => {
        dragElement = null;
    });


    // DELETE EVENT

    deleteBtn.addEventListener("click", () => {
        task.remove();

        saveTasks();
        updateCounts();
    });

    return task;
}



// FUNCTION TO SAVE TASKS IN LOCALSTORAGE

function saveTasks() {

    columns.forEach((column) => {

        const tasks = column.querySelectorAll(".task");

        tasksData[column.id] = Array.from(tasks).map((t) => {
            return {
                title: t.querySelector("h2").textContent,
                desc: t.querySelector("p").textContent
            };
        });

    });

    localStorage.setItem("tasks", JSON.stringify(tasksData));
}



// FUNCTION TO UPDATE COUNTS

function updateCounts() {

    columns.forEach((column) => {

        const tasks = column.querySelectorAll(".task");
        const count = column.querySelector(".heading-right");

        if (count) {
            count.textContent = tasks.length;
        }

    });

}



// LOADING TASKS FROM LOCALSTORAGE

if (localStorage.getItem("tasks")) {

    try {

        const data = JSON.parse(localStorage.getItem("tasks"));

        for (const col in data) {

            const column = document.querySelector(`#${col}`);

            if (column && Array.isArray(data[col])) {

                data[col].forEach((oldTask) => {

                    const task = createTask(oldTask.title, oldTask.desc);

                    column.append(task);

                });

            }

        }

    } catch (error) {

        console.log("Error loading tasks:", error);

    }

}

updateCounts();



// DRAG AND DROP FUNCTIONALITY

function addHoverEffect(col) {

    col.addEventListener("dragenter", (e) => {
        e.preventDefault();

        col.classList.add("hover-effect");
    });


    col.addEventListener("dragleave", (e) => {
        e.preventDefault();

        col.classList.remove("hover-effect");
    });


    col.addEventListener("dragover", (e) => {
        e.preventDefault();
    });


    col.addEventListener("drop", (e) => {

        e.preventDefault();

        if (dragElement) {

            col.append(dragElement);

            dragElement = null;

            saveTasks();

            updateCounts();

        }

        col.classList.remove("hover-effect");

    });

}


addHoverEffect(todo);
addHoverEffect(progress);
addHoverEffect(done);



// OPEN MODAL

const newTaskBtn = document.querySelector("#newtask-btn");

newTaskBtn.addEventListener("click", () => {

    modal.classList.add("showModal");

});



// CLOSE MODAL

const blurFilter = document.querySelector(".blur-filter");

blurFilter.addEventListener("click", () => {

    modal.classList.remove("showModal");

});



// CREATING NEW TASK

const confirmBtn = document.querySelector("#confirm-btn");

const taskName = document.querySelector(".task-name");
const desc = document.querySelector(".desc");


confirmBtn.addEventListener("click", () => {

    // CHECKING EMPTY INPUTS

    if (taskName.value.trim() === "" || desc.value.trim() === "") {

        alert("Please fill all the fields!");

        return;

    }


    const task = createTask(taskName.value, desc.value);


    // ADD TASK TO TODO COLUMN

    todo.append(task);


    // SAVE TASKS

    saveTasks();

    updateCounts();


    // CLEAR INPUT FIELDS

    taskName.value = "";
    desc.value = "";


    // CLOSE MODAL

    modal.classList.remove("showModal");

});
