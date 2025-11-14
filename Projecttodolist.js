const express = require('express')
const port = 8000

const app = express()
app.use(express.json())

let tasks = [
  { id: 1, title: 'Belajar Express', completed: false },
  { id: 2, title: 'Kerjakan tugas PBF', completed: false },
  { id: 3, title: 'Belajar Node', completed: true }
]

app.get('/tasks', (req, res) => {
  res.status(200).json({
    total: tasks.length,
    data: tasks,
    note: 'All task list'
  })
})

app.get('/tasks/:id', (req, res) => {
  const id_task = parseInt(req.params.id)
  const result = tasks.find(t => t.id === id_task)
  if (!result) {
    return res.status(404).json({
      message: 'Task not found'
    })
  }
  res.status(200).json({
    message: 'Success',
    data: result
  })
})

app.post('/tasks', (req, res) => {
  const { title, completed } = req.body
  if (!title) {
    return res.status(400).json({
      message: 'Title is required'
    })
  }
  const newTask = {
    id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
    title,
    completed: completed || false
  }
  tasks.push(newTask)
  res.status(201).json({
    message: 'Task created successfully',
    data: newTask
  })
})

app.put('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const { title, completed } = req.body
  const task = tasks.find(t => t.id === id)
  if (!task) {
    return res.status(404).json({
      message: 'Task not found'
    })
  }
  if (title !== undefined) task.title = title
  if (completed !== undefined) task.completed = completed
  res.status(200).json({
    message: 'Task updated successfully',
    data: task
  })
})

app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const index = tasks.findIndex(t => t.id === id)
  if (index === -1) {
    return res.status(404).json({
      message: 'Task not found'
    })
  }
  const deleted = tasks.splice(index, 1)
  res.status(200).json({
    message: 'Task deleted successfully',
    deleted
  })
})

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})
