let container = document.querySelector(".container")
let addButton = document.querySelector(".btn");
let inputElement = document.querySelector(".input")
addButton.addEventListener("click", function () {

    let Task = document.createElement("div");
    let removeTask = document.createElement("button");

    Task.innerHTML = `<h3>${inputElement.value}</h3>`;
    Task.className = "task";

    removeTask.textContent = "remove";
    removeTask.className = "remove";

    removeTask.addEventListener("click", () => {
        Task.remove();
    });


    Task.append(removeTask);
    container.append(Task)


});