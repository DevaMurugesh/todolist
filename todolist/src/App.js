import React, { useState } from 'react'

const App = () => {
  const [todo, setTodo] = useState('')
  const [todoList, setTodoList] = useState([])

  const addTodo = () => {
    if (todo.trim() === '') return

    setTodoList((prev) => [
      ...prev,
      { id: Date.now(), text: todo, completed: false }
    ])
    setTodo('')
  }

  const toggleComplete = (id) => {
    setTodoList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    )
  }

  const deleteTodo = (id) => {
    setTodoList((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div className='app-container'>
      <h1>ToDo List</h1>

      <div className='input-container'>
        <input
          type='text'
          placeholder='Add a new Task...'
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />
        <button className='add-btn' onClick={addTodo}>Add</button>
      </div>

      <ul className='todo-list'>
        {todoList.map((item) => (
          <li
            key={item.id}
            onClick={() => toggleComplete(item.id)}
            style={{
              cursor: 'pointer',
              textDecoration: item.completed ? 'line-through' : 'none',
              color: item.completed ? 'gray' : 'black'
            }}
          >
            <span>{item.text}</span>

            <button
              className='deletebtn'
              onClick={(e) => {
                e.stopPropagation()
                deleteTodo(item.id)
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
