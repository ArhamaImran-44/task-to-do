let task = document.getElementById("task");
let addBtn = document.getElementById("add");
let list = document.getElementById("task-list");

let editItem = null;

addBtn.onclick = function () {

    if (task.value === "") {
        alert("Enter a task");
        return;
    }

    if (editItem == null) {

        list.innerHTML += `
        <li>
            <span>${task.value}</span>
            <button onclick="edit(this)">Edit</button>
            <button onclick="deleted(this)">Delete</button>
        </li>`;
    }
    else {

        editItem.innerText = task.value;
        editItem = null;
        addBtn.innerText = "Add";
    }

    task.value = "";
};

function edit(btn) {
    editItem = btn.parentElement.firstElementChild;
    task.value = editItem.innerText;
    addBtn.innerText = "Update";
}

function deleted(btn) {
    btn.parentElement.remove();
}