const todosBox = document.getElementById("todos");
const searchInput = document.getElementById("search");
const allBtn = document.getElementById("all");
const completedBtn = document.getElementById("completed");
const notCompletedBtn = document.getElementById("notCompleted");

let todosData = [];
let cFilter = "all";
let searchValue = "";

function getTodos() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "https://jsonplaceholder.typicode.com/todos");

  xhr.onload = function () {
    if (xhr.status === 200) {
      todosData = JSON.parse(xhr.responseText);
      rTodos();
    } else {
      console.log("error" + xhr.status);
    }
  };

  xhr.send();
}

function rTodos() {
  let filtered = [];

  if (cFilter === "completed") {
    for (let i = 0; i < todosData.length; i++) {
      if (todosData[i].completed === true) {
        filtered.push(todosData[i]);
      }
    }
  } else if (cFilter === "notCompleted") {
    for (let i = 0; i < todosData.length; i++) {
      if (todosData[i].completed === false) {
        filtered.push(todosData[i]);
      }
    }
  } else {
    filtered = todosData;
  }

  if (searchValue.trim() !== "") {
    const text = searchValue.toLowerCase();
    const temp = [];
    for (let i = 0; i < filtered.length; i++) {
      if (filtered[i].title.toLowerCase().includes(text)) {
        temp.push(filtered[i]);
      }
    }
    filtered = temp;
  }

  todosBox.innerHTML = "";

  filtered.forEach((todo) => {
    const div = document.createElement("div");
    div.classList.add("todo");

    if (todo.completed) {
      div.classList.add("completed");
    }

    div.textContent = todo.title;
    todosBox.appendChild(div);
  });
}

function setActiveButton(activeBtn) {
  const buttons = document.querySelectorAll("button");
  buttons.forEach((btn) => btn.classList.remove("active"));
  activeBtn.classList.add("active");
}

allBtn.addEventListener("click", () => {
  cFilter = "all";
  setActiveButton(allBtn);
  rTodos();
});

completedBtn.addEventListener("click", () => {
  cFilter = "completed";
  setActiveButton(completedBtn);
  rTodos();
});

notCompletedBtn.addEventListener("click", () => {
  cFilter = "notCompleted";
  setActiveButton(notCompletedBtn);
  rTodos();
});

searchInput.addEventListener("input", (e) => {
  searchValue = e.target.value;
  rTodos();
});

getTodos();
