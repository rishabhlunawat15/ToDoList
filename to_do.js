let saved;
let todoList=[];
saved=localStorage.getItem('todoList');
if(saved){
    todoList=JSON.parse(saved);
}
displayItems();


function addTodo(){
    let inputElement=document.querySelector('#todo-input').value;
    let inputdate=document.querySelector('#todo-date').value;
    todoList.push({item:inputElement, dueDate:inputdate});
    document.querySelector('#todo-input').value='';
    document.querySelector('#todo-date').value='';
    displayItems();
    localStorage.setItem('todoList',JSON.stringify(todoList));
}
function displayItems(){
    let displayElement=document.querySelector('.todo-container');
    displayElement.innerHTML = '';
    for(let i=0;i<todoList.length;i++){
        displayElement.innerHTML+=` 
            <span>${todoList[i].item}</span>
            <span>${todoList[i].dueDate}</span>
            <button id="delete" onclick="
            todoList.splice(${i},1);
            displayItems();
            ">Delete</button>
            `;
    }
    
}