let tasks = [
    {
        id: -1,
        name: "Làm bài test",
        personInCharge: "Nghi",
        deadline: "12/06",
        status: "Đang làm",
    },
];

if (localStorage.getItem("tasks")) {
    tasks = JSON.parse(localStorage.getItem("tasks"))
};

let taskEdit = null;
let countID = 0;
const tbodyEl = document.querySelector("tbody");
const searchTaskEl = document.querySelector("#searchTask"); 

function renderUi(arrTask) {
    let html = ``;
    for (let i = 0; i < arrTask.length; i++) {
        html += `
        <tr>
            <td>${arrTask[i].id}</td>
            <td>${arrTask[i].name}</td>
            <td>${arrTask[i].personInCharge}</td>
            <td>${arrTask[i].deadline}</td>
            <td>${arrTask[i].status}</td>
            <td><button onclick="edit(${arrTask[i].id})">Edit</button></td>
            <td><button onclick="del(${arrTask[i].id})">Delete</button></td>
        </tr>`
    }
    tbodyEl.innerHTML = html

    if (taskEdit) {
        let formEdit = document.querySelector(".task");
        formEdit.querySelectorAll("input")[0].value = taskEdit.name;
        formEdit.querySelectorAll("input")[1].value = taskEdit.personInCharge;
        formEdit.querySelectorAll("input")[2].value = taskEdit.deadline;
        formEdit.querySelectorAll("input")[3].value = taskEdit.status;
    }
    localStorage.setItem("tasks", JSON.stringify(tasks))
};

renderUi(tasks);

function del(taskId) {
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id == taskId) {
            alert("Bạn có chắc chắn muốn xóa?");
            tasks.splice(i,1);
            break;
        }
    }
    renderUi(tasks);
};

function sort() {
    renderUi(tasks.sort((a, b) => a.name.localeCompare(b.name)))
};


function edit(taskId) {
    for (let i = 0; i < tasks.length; i++) {
        if (taskId == tasks[i].id) {
            taskEdit = tasks[i];
            break;
        }
    }
    renderUi (tasks);
};


function save(newTask) {
    newTask.preventDefault();
    const task = newTask.target;

    let taskNew = {
        id: taskEdit ? taskEdit.id : countID++,
        name: task.name.value,
        personInCharge: task.personInCharge.value,
        deadline: task.deadline.value,
        status: task.status.value,
    };
    if (taskEdit) {
        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].id === taskEdit.id) {
                tasks[i] = taskNew;
                break;
            }
        }
        taskEdit = null;
        task.reset();
    } else {
        tasks.push(taskNew);
        task.reset();
    }
    renderUi (tasks);
};


function search() {
    let searchText = searchTaskEl.value;
    let result = [];

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].name.includes(searchText) || tasks[i].personInCharge.includes(searchText)) {
            result.push(tasks[i])
        }
    }
    console.log(result);
    renderUi (result);
};