
const form = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const categorySelect = document.querySelector("#category");

const taskContainer = document.querySelector("#taskContainer");

const themeBtn = document.querySelector("#themeBtn");
const searchInput = document.querySelector("#search");

const completedCount =
    document.querySelector("#completedCount");

const pendingCount =
    document.querySelector("#pendingCount");

const clearAllBtn =
    document.querySelector("#clearAll");



const TASK_KEY = "tasks";
const THEME_KEY = "theme";


console.log(taskInput.value);


console.log(
    taskInput.getAttribute("value")
);


document.addEventListener(
    "DOMContentLoaded",
    initializeApp
);

function initializeApp() {

    loadTheme();

    loadTasks();

    updateCounters();

}


form.addEventListener("submit", function (event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    const category =
        categorySelect.value;

    if (!title) return;

    createTask({
        id: Date.now(),
        title,
        category,
        status: "pending"
    });

    form.reset();

});


function createTask(taskObj) {

    const fragment =
        document.createDocumentFragment();

    const card =
        document.createElement("div");

    card.classList.add("task-card");

    card.dataset.id =
        taskObj.id;

    card.dataset.status =
        taskObj.status;

    card.dataset.category =
        taskObj.category;



    const title =
        document.createElement("h3");

    title.appendChild(
        document.createTextNode(
            taskObj.title
        )
    );



    const category =
        document.createElement("p");

    category.appendChild(
        document.createTextNode(
            `Category : ${taskObj.category}`
        )
    );



    const buttonGroup =
        document.createElement("div");

    buttonGroup.classList.add(
        "button-group"
    );



    const editBtn =
        document.createElement("button");

    editBtn.textContent = "✏ Edit";

    editBtn.classList.add("edit");



    const completeBtn =
        document.createElement("button");

    completeBtn.textContent =
        "✔ Complete";

    completeBtn.classList.add(
        "complete"
    );


    const deleteBtn =
        document.createElement("button");

    deleteBtn.textContent =
        "🗑 Delete";

    deleteBtn.classList.add(
        "delete"
    );

    buttonGroup.append(
        editBtn,
        completeBtn,
        deleteBtn
    );

    card.append(
        title,
        category,
        buttonGroup
    );

    if (
        taskObj.status ===
        "completed"
    ) {
        card.classList.add(
            "completed"
        );
    }

    fragment.appendChild(card);

    taskContainer.appendChild(
        fragment
    );

    saveTasks();

    updateCounters();

}



taskContainer.addEventListener(
    "click",
    function (event) {

        const card =
            event.target.closest(
                ".task-card"
            );

        if (!card) return;


        if (
            event.target.classList.contains(
                "delete"
            )
        ) {

            card.remove();

            saveTasks();

            updateCounters();

        }


        if (
            event.target.classList.contains(
                "complete"
            )
        ) {

            toggleTaskStatus(card);

        }



        if (
            event.target.classList.contains(
                "edit"
            )
        ) {

            editTask(card);

        }

    }
);



function toggleTaskStatus(card) {

    card.classList.toggle(
        "completed"
    );

    const currentStatus =
        card.dataset.status;

    card.dataset.status =
        currentStatus ===
        "completed"
            ? "pending"
            : "completed";

    saveTasks();

    updateCounters();

}



function editTask(card) {

    const heading =
        card.querySelector("h3");

    const currentTitle =
        heading.textContent;

    const newTitle =
        prompt(
            "Edit Task",
            currentTitle
        );

    if (
        !newTitle ||
        !newTitle.trim()
    )
        return;

    const updatedHeading =
        document.createElement("h3");

    updatedHeading.textContent =
        newTitle.trim();

    heading.replaceWith(
        updatedHeading
    );

    saveTasks();

}



searchInput.addEventListener(
    "input",
    function () {

        const keyword =
            this.value
                .toLowerCase()
                .trim();

        const tasks =
            document.querySelectorAll(
                ".task-card"
            );

        tasks.forEach(task => {

            const text =
                task.textContent
                    .toLowerCase();

            task.style.display =
                text.includes(keyword)
                    ? "block"
                    : "none";

        });

    }
);



clearAllBtn.addEventListener(
    "click",
    function () {

        const confirmDelete =
            confirm(
                "Delete all tasks?"
            );

        if (!confirmDelete)
            return;

        taskContainer.innerHTML =
            "";

        localStorage.removeItem(
            TASK_KEY
        );

        updateCounters();

    }
);



function updateCounters() {

    const allTasks =
        document.querySelectorAll(
            ".task-card"
        );

    const completedTasks =
        document.querySelectorAll(
            '.task-card[data-status="completed"]'
        );

    completedCount.textContent =
        completedTasks.length;

    pendingCount.textContent =
        allTasks.length -
        completedTasks.length;

}



function saveTasks() {

    const tasks = [];

    document
        .querySelectorAll(
            ".task-card"
        )
        .forEach(card => {

            tasks.push({
                id:
                    card.dataset.id,

                title:
                    card.querySelector(
                        "h3"
                    ).textContent,

                category:
                    card.dataset
                        .category,

                status:
                    card.dataset
                        .status
            });

        });

    localStorage.setItem(
        TASK_KEY,
        JSON.stringify(tasks)
    );

}


function loadTasks() {

    const savedTasks =
        JSON.parse(
            localStorage.getItem(
                TASK_KEY
            )
        ) || [];

    savedTasks.forEach(task => {

        createTask(task);

    });

}


themeBtn.addEventListener(
    "click",
    toggleTheme
);

function toggleTheme() {

    document.body.classList.toggle(
        "dark"
    );

    const currentTheme =
        document.body.classList.contains(
            "dark"
        )
            ? "dark"
            : "light";

    document.body.setAttribute(
        "data-theme",
        currentTheme
    );

    localStorage.setItem(
        THEME_KEY,
        currentTheme
    );

}


function loadTheme() {

    const savedTheme =
        localStorage.getItem(
            THEME_KEY
        );

    if (
        savedTheme === "dark"
    ) {

        document.body.classList.add(
            "dark"
        );

        document.body.setAttribute(
            "data-theme",
            "dark"
        );

    }

}


const demo =
    document.createElement("div");

demo.setAttribute(
    "data-demo",
    "hello"
);

console.log(
    demo.getAttribute(
        "data-demo"
    )
);

console.log(
    demo.hasAttribute(
        "data-demo"
    )
);

demo.removeAttribute(
    "data-demo"
);

console.log(
    demo.hasAttribute(
        "data-demo"
    )
);



const grandparent =
    document.querySelector(
        "#grandparent"
    );

const parent =
    document.querySelector(
        "#parent"
    );

const child =
    document.querySelector(
        "#childBtn"
    );



grandparent.addEventListener(
    "click",
    () =>
        console.log(
            "Grandparent Capture"
        ),
    true
);

parent.addEventListener(
    "click",
    () =>
        console.log(
            "Parent Capture"
        ),
    true
);

child.addEventListener(
    "click",
    () =>
        console.log(
            "Child Capture"
        ),
    true
);



grandparent.addEventListener(
    "click",
    () =>
        console.log(
            "Grandparent Bubble"
        )
);

parent.addEventListener(
    "click",
    () =>
        console.log(
            "Parent Bubble"
        )
);

child.addEventListener(
    "click",
    () =>
        console.log(
            "Child Bubble"
        )
);
