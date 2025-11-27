let taskData = {};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const addNewTask = document.querySelector("#add-new-task");
const modal = document.querySelector(".modal");
const bg = document.querySelector(".bg");
const taskAddition = document.querySelector("#task-addition");

let columns = [todo, progress, done];

let tasks = document.querySelectorAll(".info");

let dragElement = null;

const updateCount = (column) => {
    columns.forEach((col) => {
      const tasks = col.querySelectorAll(".info");
      const count = col.querySelector(".count");

      taskData[col.id] = Array.from(tasks).map((t) => {
        return {
          title: t.querySelector("h2").innerText,
          description: t.querySelector("p").innerText,
        };
      });

      localStorage.setItem("tasks", JSON.stringify(taskData));

      count.innerText = tasks.length;
    });
}

const addTask = (title,desc,column) => {
    const div = document.createElement("div");
      div.classList.add("info");
      div.setAttribute("draggable", "true");

      div.innerHTML = `
        <h2>${title}</h2>
        <p>${desc}</p>
        <button>Delete</button>
    `;
    column.appendChild(div);
    div.addEventListener("drag", (e) => {
    dragElement = div;
  });
  const delButton = div.querySelector("button");
  delButton.addEventListener("click",() => {
    div.remove();
    updateCount()
  })


}

if (localStorage.getItem("tasks")) {
  const data = JSON.parse(localStorage.getItem("tasks"));

  for (const col in data) {
    const column = document.querySelector(`#${col}`);
    data[col].forEach((task) => {
        addTask(task.title,task.description,column);
    });
    const tasks = column.querySelectorAll(".info");
    const count = column.querySelector(".count");
    count.innerText = tasks.length;
  }
}

tasks.forEach((info) => {
  info.addEventListener("drag", (e) => {
    console.log("dragging", e);
    dragElement = info;
  });
});

const dragAndDrop = (column) => {
  column.addEventListener("dragenter", (e) => {
    e.preventDefault();
    column.classList.add("hover-over");
  });
  column.addEventListener("dragleave", (e) => {
    e.preventDefault();
    column.classList.remove("hover-over");
  });

  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  column.addEventListener("drop", (e) => {
    e.preventDefault();
    column.appendChild(dragElement);
    column.classList.remove("hover-over");

    updateCount()
  });
};

dragAndDrop(todo);
dragAndDrop(progress);
dragAndDrop(done);

taskAddition.addEventListener("click", () => {
  const taskTitle = document.querySelector("#text-title-input").value;
  const taskDesc = document.querySelector("#text-desc-input").value;

  addTask(taskTitle,taskDesc,todo)
  
  updateCount()
    document.querySelector("#text-title-input").value = ""
    document.querySelector("#text-desc-input").value = "";
  modal.classList.remove("active");
  updateCount()
});

addNewTask.addEventListener("click", () => {
  modal.classList.add("active");
  console.log("clicked");
});

bg.addEventListener("click", () => {
  modal.classList.remove("active");
});
