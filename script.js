function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.innerText = task;

    // Add delete button
    let btn = document.createElement("button");
    btn.innerText = "❌";
    btn.onclick = function () {
        li.remove();
    };

    li.appendChild(btn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}

li.onclick = function () {
    li.style.textDecoration = "line-through";
};