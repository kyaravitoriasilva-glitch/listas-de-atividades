const Form = document.getElementById('form')
const Input = document.getElementsByClassName('input')
const todoUl = document.getElementById('todos')

const todos = JSON.parse(localStorage.getItem('todos'))

if(todos){
    todos.forEach(todo => AddTodo(todo))}
    