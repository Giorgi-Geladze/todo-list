const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
const url = isLocal 
    ? "http://localhost:3000/todoApp"
    : "https://todo-list-api-two-mu.vercel.app/todoApp";



const todoul = document.querySelector("#todoul")
const checkbox = document.querySelector(".scales")
const deleteall = document.querySelector(".deleteallbtn")
const todoinput = document.querySelector(".todoinput")
const addbtn = document.querySelector(".addbtn")
let timeOut;

const checkboxSavedState = sessionStorage.getItem("checkboxState")
checkbox.checked = checkboxSavedState === "true"

getAlltodo()

function dom(data) {
    
    let todoli = document.createElement("li")
    todoli.className = `todoli${data.isCompleted ? " completed" : ""}`
    todoli.setAttribute("id", data._id)
    todoli.addEventListener("click", () => completeToggle(data._id, data.isCompleted))


    let textdiv = document.createElement("div")
    textdiv.className = "textvalue"

    let textValue = document.createTextNode(data.text)

    let editInput = document.createElement("input")
    editInput.setAttribute("class", "editinput")
    editInput.setAttribute("type", "text")
    editInput.setAttribute("name", "input")
    editInput.setAttribute("value", data.text)
    editInput.setAttribute("style", "display:none;")
    editInput.addEventListener("keyup", (e) => edit.entertext(e, data._id, textdiv, editInput, editbtn, deletebtn, savebtn, cancelbtn))
    
    let div = document.createElement("div")
    div.className = "libtn"

    let editbtn = document.createElement("button")
    editbtn.className = "editbtn"
    editbtn.innerText = "edit"
    editbtn.addEventListener("click", (e) => edit.disappear(e, data._id, textdiv, editInput, editbtn, deletebtn, savebtn, cancelbtn))
    
    let deletebtn = document.createElement("button")
    deletebtn.className ="deletebtn"
    deletebtn.innerText = "delete"
    deletebtn.addEventListener("click", (e) => deletetodo(e, data._id))
    
    let savebtn = document.createElement("button")
    savebtn.setAttribute("class", "savebtn")
    savebtn.innerText = "save"
    savebtn.setAttribute("style", "display:none;")
    savebtn.addEventListener("click", async (e) => await edittodo(e, data._id, textdiv, editInput, editbtn, deletebtn, savebtn, cancelbtn))
    
    let cancelbtn = document.createElement("button")
    cancelbtn.setAttribute("class", "cancelbtn")
    cancelbtn.innerText = "cancel"
    cancelbtn.setAttribute("style", "display:none;")
    cancelbtn.addEventListener("click", (e) => edit.goback(e, data._id, textdiv, editInput, editbtn, deletebtn, savebtn, cancelbtn))

    textdiv.appendChild(textValue)
    div.appendChild(editbtn)
    div.appendChild(deletebtn)
    div.appendChild(savebtn)
    div.appendChild(cancelbtn)
    todoli.appendChild(textdiv)
    todoli.appendChild(editInput)
    todoli.appendChild(div)


    todoul.appendChild(todoli)

    document.addEventListener("click", (e) => {
        if (!editInput.contains(e.target) && !editbtn.contains(e.target)) {
            clearTimeout(timeOut)
            edit.goback(e, data._id, textdiv, editInput, editbtn, deletebtn, savebtn, cancelbtn)
        }
    })
}


// ----------------------------------------------------


addbtn.addEventListener("click", async(e) => {
    e.preventDefault()

    let text = todoinput.value.trim()
    
    if (text === '') return alert("input value is empty!")

    try {
        const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
    });

    // if (!response.ok) {
    //     throw new Error("input value Error!")
    // } else {
    //     alert("data succesfully added!")
    // }
    
    todoinput.value = ""
    todoul.innerHTML = ""

    getAlltodo()
    
    } catch (error) {
        console.log(error);
    }
    
})


async function getAlltodo() {
    try {
        const response = await fetch(checkbox.checked ? `${url}/sort` : `${url}`, {
            method: "GET"
        })
        const data = await response.json()
        data.data.forEach(element => {
            dom(element);
        });
        enableDragAndDrop();
        
    } catch (error) {
        console.log(error);
    }
}

checkbox.addEventListener("change", async() => {
    try {
        sessionStorage.setItem("checkboxState", checkbox.checked)

        const response = await fetch(checkbox.checked ? `${url}/sort` : `${url}`, {
            method: "GET"
        });
        const data = await response.json();
        todoul.innerHTML = "";
        data.data.forEach(element => {
            dom(element);
        });


    } catch (error) {
        console.log(error);
    }
})

async function deletetodo(e, id) {
    e.stopPropagation();
    if (confirm("do you want to delete this todo?")) {
        try {

            const response = await fetch(`${url}/${id}`, {
                method: "DELETE",
            })

            todoul.innerHTML = ""

            getAlltodo()

            alert("todo is deleted")
        } catch (error) {
            console.log(error);        
        }
    }
}


deleteall.addEventListener("click", async(e)=>{
    e.preventDefault()
    if(confirm("do you really want to delete all todos?")) {
        try {
            const response = await fetch(url, {
                method: "DELETE"
            })

            todoul.innerHTML = ""
            
            getAlltodo()
            
            alert("all todos is deleted!")
        } catch (error) {
            console.log(error);
        }
    }

})


async function completeToggle(id, isCompleted) {
    try {
        const response = await fetch(`${url}/${id}/toggle`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ isCompleted: !isCompleted })
        })

        if (!response.ok) throw new Error("toggle error")
        
        todoul.innerHTML = ""

        getAlltodo()

    } catch (error) {
        console.log(error);
    }
}

async function edittodo(e, id, textdiv, editInput, editbtn, deletebtn, savebtn, cancelbtn) {
    try {
        e.stopPropagation();

        clearTimeout(timeOut)

        const newText = editInput.value

        const response = await fetch(`${url}/${id}/edit`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ text: newText })
        })

        // if(!response.ok) throw new Error("error in text editing") //! ეს ქმნის პრობლემას!
        
        todoul.innerHTML = ""
        
        await getAlltodo()

        edit.goback(e, id, textdiv, editInput, editbtn, deletebtn, savebtn, cancelbtn)

    } catch (error) {
        console.log(error);
    }
}

const edit = {
    disappear: async (e, id, textdiv, editInput, editbtn, deletebtn, savebtn, cancelbtn) => {
        e.stopPropagation();
        
        textdiv.style.display = "none"
        editInput.style.display = "block"
        
        const end = editInput.value.length; // input-ის ბოლო ელემენტს აირჩევს click-ზე
        editInput.setSelectionRange(end, end);
        editInput.focus({preventScroll: true}) // სქროლინგი გაჩერდება

        editbtn.style.display = "none"
        deletebtn.style.display = "none"

        savebtn.style.display = "block"
        cancelbtn.style.display = "block"
        
        timeOut = setTimeout(async() => {
            if (confirm("do you want to save this todo or cancel?")) {
                await edittodo(e, id, textdiv, editInput, editbtn, deletebtn, savebtn, cancelbtn)
                // edit.goback(e, id, textdiv, editInput, editbtn, deletebtn, savebtn, cancelbtn)
            } else {
                edit.goback(e, id, textdiv, editInput, editbtn, deletebtn, savebtn, cancelbtn)
            }
        }, 10000)
    },
    entertext: async (e, id, textdiv, editInput, editbtn, deletebtn, savebtn, cancelbtn) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (e.key === "Enter") {
            clearTimeout(timeOut)
            await edittodo(e, id, textdiv, editInput, editbtn, deletebtn, savebtn, cancelbtn)
            // edit.goback(e, id, textdiv, editInput, editbtn, deletebtn, savebtn, cancelbtn)
        }
    },
    goback: async (e, id, textdiv, editInput, editbtn, deletebtn, savebtn, cancelbtn) => {
        e.stopPropagation();

        clearTimeout(timeOut)

        textdiv.style.display = "block"
        editInput.style.display = "none"
        editInput.blur()

        editbtn.style.display = "block"
        deletebtn.style.display = "block"

        savebtn.style.display = "none"
        cancelbtn.style.display = "none"
    }
}



// ! ----------- drag&drop -----------------
// todo -------- ეს ნაწილი -----------------
// todo -------- სამწუხაროდ ---------------
// todo -------- ჩემი არააა -----------------
// todo -------- მზა ჩავამატე --------------



let isDragging = false;
let draggedItem = null;

function makeDraggable(li) {
    li.draggable = true;

    // Desktop events
    li.addEventListener("dragstart", () => {
        isDragging = true;
        draggedItem = li;
        li.classList.add("dragging");
    });

    li.addEventListener("dragend", () => {
        setTimeout(() => isDragging = false, 50);
        li.classList.remove("dragging");
        draggedItem = null;
        saveNewOrder();
    });

    // Mobile events
    li.addEventListener("touchstart", (e) => {
        draggedItem = li;
        li.classList.add("dragging");
    });

    li.addEventListener("touchmove", (e) => {
        e.preventDefault();
        const touch = e.touches[0];
        const list = li.parentElement;
        const afterElement = getDragAfterElement(list, touch.clientY);
        if (!afterElement) {
            list.appendChild(draggedItem);
        } else {
            list.insertBefore(draggedItem, afterElement);
        }
    });

    li.addEventListener("touchend", () => {
        li.classList.remove("dragging");
        draggedItem = null;
        saveNewOrder();
    });
}


function enableDragAndDrop() {
    const list = document.getElementById("todoul");

    list.querySelectorAll("li").forEach(li => {
        makeDraggable(li);
    });

    // Desktop dragover
    list.addEventListener("dragover", (e) => {
        e.preventDefault();
        const draggingItem = list.querySelector(".dragging");
        const afterElement = getDragAfterElement(list, e.clientY);
        if (!afterElement) {
            list.appendChild(draggingItem);
        } else {
            list.insertBefore(draggingItem, afterElement);
        }
    });
}

function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll("li:not(.dragging)")];

    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - (box.top + box.height / 2);
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY, element: null }).element;
}

function saveNewOrder() {
    const ids = [...document.querySelectorAll("#todoul li")]
        .map(li => li.id);

    fetch(`${url}/reorder`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order: ids })
    }).catch(err => console.log(err));
}
