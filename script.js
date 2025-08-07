// ///function declaration
// // function greeting() {
// //     console.log('Good morning class')
// // }

// ///function expression

// const greet = function() {
//     console.log('Good afternoon, Allen')
// }

// function greeting(name) {
//     console.log(`Good morning everyone, my name is ${name}`)
// }

// // const calcAge = (name, yearOfBirth) => {
// //     console.log(`Good morning everyone, my name is ${name} and i am ${2025 - yearOfBirth} years old`)
// // }

// // calcAge('Allen', 1998)
// // calcAge('comfort', 2002)
// // calcAge('Akin', 2000)
// // calcAge('Godfrey', 2001)

// // const calcAge = function (birthYear) {
// //     return 2025 - birthYear
// // }

// // const yearsUntilRetirement = function(birthYear, firstName)   {
// //     const age = calcAge(birthYear)
// //     const retirement = 65 - age

// //     if(retirement > 0) {
// //         console.log(`${firstName} retires in ${retirement}`)
// //     } else {
// //         console.log(`${firstName} has already retired`)
// //     }
// // }

// // console.log(yearsUntilRetirement(1998, 'Allen'))

// /////Array
// const friend1 = 'James'
// const friend2 = 'Margret'
// const friend3 = 'comfort'

// console.log(friend1, friend2, friend3)

// // console.log(friends[2])

// ////Basic Array methods
// const friends = ['James', 'Margret', 'Comfort', 'Hammed']
//  friends.push('Daniel') ///Add to the end
// // const newFriends = friends.unshift('Daniel') /// Add to the beginning

//// DOM ELEMENTS SELECTION
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const totalTaskElement = document.getElementById("total-tasks");
const completedTask = document.getElementById("completed-tasks");
const pendingTask = document.getElementById("pending-tasks");
const filterButtons = document.querySelectorAll(".filter-btn");

//// TASK DATA STORAGE
let tasks = [];
let taskIdCounter = 1;
let currentFilter = "all";

//// CLICK EVENT ON ADD BUTTON

// BUG: This was originally placed before `addTask` was declared with `const,`
// which causes "Cannot access 'addTask' before initialization"

// addBtn.addEventListener("click", addTask); // Used before declaration

// SOLUTION : Moved to bottom after `addTask` declaration (see below)

//// ENTER KEY TRIGGERS ADD TASK
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

//// INPUT VALIDATION FOR Enable/disable Add button
taskInput.addEventListener("input", function () {
  const isEmpty = this.value.trim() === "";
  addBtn.disabled = isEmpty;
});

//// FILTERING BUTTONS AND ACTIVE STATE TOGGLE
filterButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    filterButtons.forEach((b) => b.classList.remove("active"));
    this.classList.add("active");
    currentFilter = this.dataset.filter;
    renderTask();
  });
});

//// ADD TASK FUNCTION
const addTask = () => {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter task");
    return;
  }

  /// Create task object
  const task = {
    id: taskIdCounter++,
    text: taskText,
    completed: false,
    createdAt: new Date(),
  };

  ///Updating the Array with new task
  // tasks.push()

  // BUG: Didn't push the task to array // FIX: Push task into the tasks array
  tasks.push(task);

  ///Clear input
  taskInput.value = "";

  // BUG: Typo in disabling button
  // addBtn.disable = true // FIX: use correct property
  addBtn.disabled = true;

  renderTask(); // Render updated task list
  // updateTask()
};

//// TOGGLE TASK COMPLETION
const toggleTask = (taskId) => {
  const task = tasks.find((task) => task.id === taskId);

  if (task) {
    // BUG: Used undefined variable `taskCompleted`
    // task.completed = !taskCompleted;
    task.completed = !task.completed; // FIX: toggle task's own property

    renderTask();
    // updateTask()
  }
};

//// DELETE TASK
const deleteTask = (taskId) => {
  if (confirm("Are you sure you want to delete this task?")) {
    // BUG: This line just filtered by `task.id`, no condition
    // tasks = tasks.filter(task => task.id);
    tasks = tasks.filter((task) => task.id !== taskId); // FIX: remove correct task

    renderTask();
    // updateTask()
  }
};

//// RENDER TASK LIST
const renderTask = () => {
  taskList.innerHTML = "";

  let filteredTask = tasks;

  if (currentFilter === "completed") {
    filteredTask = tasks.filter((task) => task.completed);
  } else if (currentFilter === "pending") {
    filteredTask = tasks.filter((t) => !t.completed);
  }

  if (filteredTask.length === 0) {
    emptyState.style.display = "block";
    // return;
  } else {
    emptyState.style.display = "none";

    filteredTask.forEach((task) => {
      const li = createTask(task);
      taskList.appendChild(li);
    });
  }

  updateTaskStats(); // FIX: Always update task counts when list changes
};

//// CREATE TASK HTML ELEMENT
const createTask = (task) => {
  const li = document.createElement("li");
  li.className = `task-item ${task.completed ? "completed" : ""}`;
  // li.setAttribute("data-data-id", task.id);// FIXED typo from `data-data-id` to `data-id`
  li.setAttribute("data-id", task.id);

  li.innerHTML = `
    <div class="task-content">
      <input 
        type="checkbox" 
        class="task-checkbox" 
        ${task.completed ? "checked" : ""} 
        onchange="toggleTask(${task.id})"
      >

      <span class="task-text ${task.completed ? "completed" : ""}">${
    task.text
  }</span>

      <button class="btn delete-btn" onclick="deleteTask(${task.id})">
        Delete
      </button>
    </div>
  `;

  return li;
};

//// UPDATE TASK STATS (Total, Completed, Pending)
const updateTaskStats = () => {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  totalTaskElement.textContent = total;
  completedTask.textContent = completed;
  pendingTask.textContent = pending;
};

addBtn.addEventListener("click", addTask); // FIX: Assign function reference

//// INITIALIZE
const init = () => {
  addBtn.disabled = true;
  renderTask();
};

init();
