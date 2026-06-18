const place = document.getElementById("display");
const btn = document.getElementById("btn");
const todo = document.getElementById("listcon");
place.addEventListener("keydown", (event) => { if (event.key === "Enter") btn.click(); });
btn.addEventListener("click", () => {

    if (place.value.trim() === "") {
        alert("Write something!");
        return;
    }

    let task = document.createElement("li");
    task.textContent = place.value;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    task.appendChild(deleteBtn);

    todo.appendChild(task);

    deleteBtn.addEventListener("click", () => {
        task.remove();
    });

    place.value = "";
});