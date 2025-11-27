const inp = document.querySelector("#todo-input");
const add_btn = document.querySelector("#add-btn");
const container = document.querySelector(".todo-list");
const filterBtn = document.querySelectorAll(".filter-btn")
const clr = document.querySelector(".clear-completed");

add_btn.addEventListener("click", () => {
    if (inp.value.trim()) {
        createDiv();
        inp.value = "";
        filtrBtn();
    }
});

function createDiv() {
    const item = document.createElement("div");
    item.className = "todo-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = inp.value;

    const actions = document.createElement("div");
    actions.className = "todo-actions";

    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.textContent = "✏️";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "🗑️";

    actions.append(editBtn, deleteBtn);
    item.append(checkbox, span, actions);
    container.append(item);

    updateEmptyState();

    deleteBtn.addEventListener("click", () => {
        item.remove();
        updateEmptyState();
        totalTask();
    });

    editBtn.addEventListener("click", () => {
        if (span.isContentEditable) {
            span.contentEditable = "false";
            span.classList.remove("editing");
            editBtn.textContent = "✏️";
        } else {
            span.contentEditable = "true";
            span.classList.add("editing");
            span.focus();
            editBtn.textContent = "💾";
        }
    });

    checkbox.addEventListener("change", () => {
        item.classList.add("completed");
        editBtn.style.display = "none";
    });
    totalTask();
}

// ---------- EMPTY STATE ----------
function createEmptyState() {
    const state = document.createElement("div");
    state.className = "empty-state";

    const img = document.createElement("img");
    img.className = "empty-state-img";
    img.src = "data:image/svg+xml;base64,PHN2ZyB3...";

    const h3 = document.createElement("h3");
    h3.textContent = "No tasks yet";

    const p = document.createElement("p");
    p.textContent = "Add a task above to get started!";

    state.append(img, h3, p);
    container.append(state);
}
createEmptyState();

function updateEmptyState() {
    const emptyState = document.querySelector(".empty-state");
    const hasTasks = container.querySelectorAll(".todo-item").length > 0;

    emptyState.style.display = hasTasks ? "none" : "initial";
}

function filtrBtn() {
    filterBtn.forEach(btn => {
        btn.addEventListener("click", () => {
            // active class ui
            filterBtn.forEach(b => b.classList.remove("all"));
            btn.classList.add("all");

            const filter = btn.dataset.filter; // all/completed/pending

            document.querySelectorAll(".todo-item").forEach(item => {
                if (filter === "all") {
                    item.style.display = "flex";
                }
                else if (filter === "completed") {
                    item.style.display = item.classList.contains("completed") ? "flex" : "none";
                }
                else if (filter === "pending") {
                    item.style.display = item.classList.contains("completed") ? "none" : "flex";
                }
            });
        });
    });
}

clr.addEventListener("click" , () => {
    document.querySelectorAll(".todo-item").forEach(item => item.remove());
    updateEmptyState();
    totalTask();
});

function totalTask(){
    const itemLeft = document.querySelector("#items-left");
    itemLeft.textContent = `total task: ${container.querySelectorAll(".todo-item").length}`;
};
