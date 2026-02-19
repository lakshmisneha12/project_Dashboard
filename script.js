// DOM Elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

const totalTasksEl = document.getElementById('totalTasks');
const completedTasksEl = document.getElementById('completedTasks');
const pendingTasksEl = document.getElementById('pendingTasks');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Initialize Chart
let ctx = document.getElementById('taskChart').getContext('2d');
let taskChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Completed', 'Pending'],
        datasets: [{
            label: 'Tasks',
            data: [0, 0],
            backgroundColor: ['#28a745', '#ffc107']
        }]
    },
    options: {
        responsive: true,
    }
});

// Functions
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateAnalytics() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    totalTasksEl.textContent = total;
    completedTasksEl.textContent = completed;
    pendingTasksEl.textContent = pending;

    // Update chart
    taskChart.data.datasets[0].data = [completed, pending];
    taskChart.update();
}

function displayTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'task-item';
        if (task.completed) li.classList.add('completed');

        li.innerHTML = `
            <span>${task.name}</span>
            <div>
                <button class="toggle">${task.completed ? 'Undo' : 'Complete'}</button>
                <button class="edit">Edit</button>
                <button class="delete">Delete</button>
            </div>
        `;

        // Toggle complete
        li.querySelector('.toggle').addEventListener('click', () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
            updateAnalytics();
        });

        // Edit task
        li.querySelector('.edit').addEventListener('click', () => {
            const newName = prompt('Edit task:', task.name);
            if (newName) {
                tasks[index].name = newName;
                saveTasks();
                displayTasks();
                updateAnalytics();
            }
        });

        // Delete task
        li.querySelector('.delete').addEventListener('click', () => {
            if (confirm('Are you sure you want to delete this task?')) {
                tasks.splice(index, 1);
                saveTasks();
                displayTasks();
                updateAnalytics();
            }
        });

        taskList.appendChild(li);
    });
}

// Add Task
addTaskBtn.addEventListener('click', () => {
    const taskName = taskInput.value.trim();
    if (taskName) {
        tasks.push({ name: taskName, completed: false });
        taskInput.value = '';
        saveTasks();
        displayTasks();
        updateAnalytics();
    }
});

// Initial load
displayTasks();
updateAnalytics();
