const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList'); // Main To-Do list
const completedList = document.getElementById('completedTaskList');
const incompleteList = document.getElementById('incompleteTaskList');

let completedTasks = 0;
let notCompletedTasks = 0;
let totalTasks = 0;

// Update Completed Counter
function updateCompletedCount() {
  document.getElementById('completedCounter').textContent = `Completed Tasks: ${completedTasks}`;
}

//  Update Not Completed Counter
function updateIncompleteCount() {
  document.getElementById('incompleteCounter').textContent = `Not Completed Tasks: ${notCompletedTasks}`;
}

// Update Total Tasks Counter
function updateTotalCount() {
  document.getElementById('totalCounter').textContent = `Total Tasks: ${totalTasks}`;
}

// Create a task item for completed/incomplete containers
function createListItem(text, targetList, type) {
  const li = document.createElement('li');
  li.className = 'task-item';
  li.textContent = text;

  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'X';
  removeBtn.className = 'remove-btn';

  removeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    targetList.removeChild(li);

    if (type === 'completed') {
      completedTasks--;
      updateCompletedCount();
    } else if (type === 'incomplete') {
      notCompletedTasks--;
      updateIncompleteCount();
    }

    totalTasks--;
    updateTotalCount();
  });

  li.appendChild(removeBtn);
  targetList.appendChild(li);

  if (type === 'completed') {
    completedTasks++;
    updateCompletedCount();
  } else if (type === 'incomplete') {
    notCompletedTasks++;
    updateIncompleteCount();
  }

  totalTasks++;
  updateTotalCount();
}

// Add task to To-Do list
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') return;

  const li = document.createElement('li');
  li.className = 'task-item';
  li.textContent = taskText;

  li.addEventListener('click', () => {
    const userChoice = confirm("Click OK for 'Task Done', or Cancel for 'Not Done'.");

    taskList.removeChild(li);

    if (userChoice) {
      createListItem(taskText, completedList, 'completed');
    } else {
      createListItem(taskText, incompleteList, 'incomplete');
    }

    totalTasks--; // Remove from To-Do
    updateTotalCount();
  });

  taskList.appendChild(li);
  taskInput.value = '';

  totalTasks++;
  updateTotalCount();
}

// Event: Add on button click
addBtn.addEventListener('click', addTask);

// Event: Add on Enter key press
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTask();
  }
});
