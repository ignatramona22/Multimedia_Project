const canvas = document.querySelector("canvas"),
    toolBtns = document.querySelectorAll(".tool"),
    fillColor = document.querySelector("#fill-color"),
    sizeSlider = document.querySelector("#size-slider"),
    colorsBtns = document.querySelectorAll(".colors .option"),
    colorPicker = document.querySelector("#color-picker"),  
    clearCanvas = document.querySelector(".clear-canvas"),
    savePNG = document.querySelector(".export-png"),
    selectBackground = document.getElementById("background"),
    shapesList = document.getElementById("shape-list"),
    ctx = canvas.getContext("2d", { willReadFrequently: true }); //context

    let isShapeAdded = false;
    let editingShapeIndex = null;5


let prevMouseX, prevMouseY, snapshot,
    isDrawing = false,
    selectedTool = "brush",
    brushWidth = 5,
    selectedColor = "#000000",
    backgroundColor = "#ffffff"
    shapes = [];

function seteazaFundalCanvas()
{
    ctx.clearRect(0, 0, canvas.width, canvas.height); 
    ctx.fillStyle = backgroundColor; 
    ctx.fillRect(0, 0, canvas.width, canvas.height); 
 }
    
 function redeseneazaCanvas() {
    shapes.forEach(shape => {
        ctx.lineWidth = shape.lineWidth;
        ctx.strokeStyle = shape.color;
        ctx.fillStyle = shape.color;

        if (shape.type === "Rectangle") {
            ctx.beginPath();
            ctx.rect(shape.x, shape.y, shape.w, shape.h); 
            if (shape.fill) {
                ctx.fill();
            } else {
                ctx.stroke();
            }
        }
        
        if (shape.type === "Circle") {
            ctx.beginPath();
            ctx.arc(shape.x, shape.y, shape.r, 0, 2 * Math.PI); 
            if (shape.fill) {
                ctx.fill();
            } else {
                ctx.stroke();
            }
        }
        
        if (shape.type === "Triangle") {
            ctx.beginPath();
            ctx.moveTo(shape.x, shape.y); 
            ctx.lineTo(shape.x + shape.w, shape.y + shape.h); 
            ctx.lineTo(shape.x - shape.w, shape.y + shape.h); 
            ctx.closePath();
            if (shape.fill) {
                ctx.fill();
            } else {
                ctx.stroke();
            }
        }
        
        if (shape.type === "Line") {
            ctx.beginPath();
            ctx.moveTo(shape.x, shape.y); 
            ctx.lineTo(shape.x + shape.w, shape.y + shape.h); 
            ctx.stroke(); 
        }
    });
}


function adaugaFormaInLista() {
    shapesList.innerHTML = ''; 
    shapes.forEach((shape, index) => {
        const li = document.createElement('li');
        li.textContent = `${shape.type} (x: ${shape.x}, y: ${shape.y}, w: ${shape.w}, h: ${shape.h})`;
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', () => {
            shapes.splice(index, 1);  
            adaugaFormaInLista();     
            ctx.clearRect(0, 0, canvas.width, canvas.height);  
            redeseneazaCanvas();  
        });  
        
        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.addEventListener('click', () => {
            editeazaForma(index); 
        });
        

        li.appendChild(deleteButton);
        li.appendChild(editButton);
        shapesList.appendChild(li);
    });
}
function editeazaForma(index) 
{
    const shape = shapes[index];
    editingShapeIndex = index; 

    const editForm = document.createElement('div');
    editForm.innerHTML = `
        <h3>Edit ${shape.type}</h3>
        <label>X: <input type="number" id="edit-x" value="${shape.x}"></label><br>
        <label>Y: <input type="number" id="edit-y" value="${shape.y}"></label><br>
        ${shape.type !== 'Circle' ? `
        <label>Width: <input type="number" id="edit-w" value="${shape.w || 0}"></label><br>
        <label>Height: <input type="number" id="edit-h" value="${shape.h || 0}"></label><br>` : `
        <label>Radius: <input type="number" id="edit-r" value="${shape.r || 0}"></label><br>`}
        <button id="save-edit">Save</button>
        <button id="cancel-edit">Cancel</button>
    `;
    document.body.appendChild(editForm);
    document.getElementById('save-edit').addEventListener('click', () => {
        shape.x = parseInt(document.getElementById('edit-x').value);
        shape.y = parseInt(document.getElementById('edit-y').value);
        if (shape.type !== 'Circle') {
            shape.w = parseInt(document.getElementById('edit-w').value);
            shape.h = parseInt(document.getElementById('edit-h').value);
        } else {
            shape.r = parseInt(document.getElementById('edit-r').value);
        }
        document.body.removeChild(editForm);
        redeseneazaCanvas();
        adaugaFormaInLista();
        editingShapeIndex = null;
    });

    document.getElementById('cancel-edit').addEventListener('click', () => {
        document.body.removeChild(editForm);
        editingShapeIndex = null;
    });
}


function deseneazaPatrat(e) {
    ctx.beginPath();
    const width = e.offsetX - prevMouseX;
    const height = e.offsetY - prevMouseY;
    if (!fillColor.checked) {
        ctx.strokeRect(prevMouseX, prevMouseY, width, height);
    } else {
        ctx.fillRect(prevMouseX, prevMouseY, width, height);
    }
}

function deseneazaCerc(e) {
    ctx.beginPath();
    const radius = Math.sqrt(Math.pow(e.offsetX - prevMouseX, 2) + Math.pow(e.offsetY - prevMouseY, 2));
    ctx.arc(prevMouseX, prevMouseY, radius, 0, 2 * Math.PI);
    if (fillColor.checked) {
        ctx.fill();
    } else {
        ctx.stroke();
    }
}

function deseneazaTriunghi(e) {
    ctx.beginPath();
    ctx.moveTo(prevMouseX, prevMouseY);
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.lineTo(prevMouseX * 2 - e.offsetX, e.offsetY);
    ctx.closePath();
    if (fillColor.checked) {
        ctx.fill();
    } else {
        ctx.stroke();
    }
}

function deseneazaLinie(e) {
    ctx.beginPath();
    ctx.moveTo(prevMouseX, prevMouseY);
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
}


function startDraw(e) 
 {
    isDrawing = true; 
    prevMouseX = e.offsetX;
    prevMouseY = e.offsetY;
    ctx.beginPath(); 
    ctx.lineWidth = brushWidth;
    ctx.strokeStyle = selectedColor;
    ctx.fillStyle = selectedColor;
    snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    isShapeAdded = false;
}
function drawing(e)
{
    if(!isDrawing || editingShapeIndex !== null) return;
    ctx.putImageData(snapshot, 0, 0); 
    if(selectedTool==="brush" || selectedTool === "eraser")
    {
        if (selectedTool === "eraser") {
            ctx.strokeStyle = backgroundColor;
        } else {
            ctx.strokeStyle = selectedColor;
        }
        
        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.stroke();
    }
    else if(selectedTool ==="rectangle")
    {
        deseneazaPatrat(e);
    }
    else if(selectedTool ==="circle" )
    {
        deseneazaCerc(e);
    }
    else if(selectedTool === "triangle")
    {
        deseneazaTriunghi(e);
    }
    else
    {
        deseneazaLinie(e);
    }
}
   

window.addEventListener("load", ()=>{
    canvas.width = canvas.clientWidth; 
    canvas.height = canvas.clientHeight;
    seteazaFundalCanvas();
});


toolBtns.forEach(btn=>{
    btn.addEventListener("click", ()=>{
        document.querySelector(".options .active").classList.remove("active");
        btn.classList.add("active");
        selectedTool = btn.id;
        console.log(selectedTool);
    });
});

sizeSlider.addEventListener("change", ()=> brushWidth = sizeSlider.value);

colorsBtns.forEach(btn=>{
    btn.addEventListener("click", ()=>{
        document.querySelector(".options .selected").classList.remove("selected");
        btn.classList.add("selected");
        selectedColor = window.getComputedStyle(btn).getPropertyValue("background-color");
    });
});

colorPicker.addEventListener("change", () => {
    selectedColor = colorPicker.value; 
    colorPicker.parentElement.style.background = selectedColor; 
});


selectBackground.addEventListener("input", () => {
    backgroundColor = selectBackground.value; 
    seteazaFundalCanvas();
});

clearCanvas.addEventListener("click", ()=>{
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    shapes = [];
    adaugaFormaInLista()
    redeseneazaCanvas();
});

savePNG.addEventListener("click", ()=>{
    const link = document.createElement("a");
    link.download = `${Date.now()}.png`; 
    link.href = canvas.toDataURL(); 
    link.click();
});

canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("mousemove", drawing); 
canvas.addEventListener("mouseup", (e) => { 
    isDrawing = false;

    if (editingShapeIndex !== null) {
        editingShapeIndex = null; 
        return; 
    }
    
    if (!isShapeAdded) {
        let shape;
        if (selectedTool === "rectangle") {
            shape = {
                type: "Rectangle",
                x: prevMouseX,
                y: prevMouseY,
                w: e.offsetX - prevMouseX,
                h: e.offsetY - prevMouseY,
                color: selectedColor,
                lineWidth: brushWidth,
                fill: fillColor.checked
            };
        } else if (selectedTool === "circle") {
            shape = {
                type: "Circle",
                x: prevMouseX,
                y: prevMouseY,
                r: Math.sqrt(Math.pow(e.offsetX - prevMouseX, 2) + Math.pow(e.offsetY - prevMouseY, 2)),
                color: selectedColor,
                lineWidth: brushWidth,
                fill: fillColor.checked
            };
        } else if (selectedTool === "triangle") {
            shape = {
                type: "Triangle",
                x: prevMouseX,
                y: prevMouseY,
                w: e.offsetX - prevMouseX,
                h: e.offsetY - prevMouseY,
                color: selectedColor,
                lineWidth: brushWidth,
                fill: fillColor.checked
            };
        } else if (selectedTool === "line") {
            shape = {
                type: "Line",
                x: prevMouseX,
                y: prevMouseY,
                w: e.offsetX - prevMouseX,
                h: e.offsetY - prevMouseY,
                color: selectedColor,
                lineWidth: brushWidth
            };
        }

        if (shape) {
            shapes.push(shape);
            adaugaFormaInLista();
        }

        isShapeAdded = true;
    }
});
