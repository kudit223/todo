let todo = ['todo1', 'todo2', 'todo3'];
let progress = [' progress1', ' progress2', ' progress3'];
let done = ['done1', 'done2', 'done3'];

let todoCol = document.querySelector('#todo')
let progressCol = document.querySelector('#progress');
let doneCol = document.querySelector('#done');

function renderTodo() {
    todoCol.innerHTML="<h1>Todo</h1>";
    todo.forEach((item, index) => {
        todoCol.innerHTML += `
    <div class="task">
        <p>${item}</p>
        <button onClick="shiftToRight('todo',${index})">&#8594</button>
    </div>`;
    })
}

function renderProgress() {
    progressCol.innerHTML="<h1>Progress</h1>";
    progress.forEach((item,index) => {
        progressCol.innerHTML += `
    <div class="task">
        <p>${item}</p>
        <button onClick="shiftToLeft('progress',${index})">&#8592</button>
        <button onClick="shiftToRight('progress',${index})">&#8594</button>
    </div>`;
    })
}
function renderDone() {
    doneCol.innerHTML=" <h1>End</h1>";
    done.forEach((item,index) => {
        doneCol.innerHTML += `
    <div class="task">
        <p>${item}</p>
        <button onClick="shiftToLeft('done',${index})">&#8592</button>
    </div>`;
    })
}
renderTodo();
renderProgress();
renderDone();

function shiftToRight(colName, index) {
    if (colName === 'todo') {
        let val=todo[index];
        todo = todo.filter((item, i) => i != index);
        renderTodo();
        progress.push(val);
        renderProgress();
    }
    else if(colName=='progress'){
        let val=progress[index];
        progress=progress.filter((item,i)=>i!==index);
        renderProgress();
        done.push(val);
        renderDone();
    }
}

function shiftToLeft(colName,index){
    if(colName=='progress'){
        let val=progress[index];
        progress=progress.filter((item,i)=>i!=index);
        renderProgress();
        todo.push(val);
        renderTodo();
    }
    else if(colName=='done'){
        let val=done[index];
        done=done.filter((item,i)=>i!=index);
        renderDone();
        progress.push(val);
        renderProgress();
    }
}

