import prisma from '../prismaClient.js'

// Get all todos for logged-in user
export const getTodos = async (req, res) => {
  try {
    const todos = await prisma.todo.findMany({
      where: { userId: req.userId }
    })
    res.json(todos)
  } catch (err) {
    console.log(err.message)
    res.sendStatus(503)
  }
}

// Create a new todo
export const createTodo = async (req, res) => {
  const { task } = req.body
  try {
    const todo = await prisma.todo.create({
      data: { task, userId: req.userId }
    })
    res.json(todo)
  } catch (err) {
    console.log(err.message)
    res.sendStatus(503)
  }
}

// Update a todo
export const updateTodo = async (req, res) => {
  const { completed } = req.body
  const { id } = req.params

  try {
    const updatedTodo = await prisma.todo.update({
      where: { id: parseInt(id), userId: req.userId },
      data: { completed: !!completed }
    })
    res.json(updatedTodo)
  } catch (err) {
    console.log(err.message)
    res.sendStatus(503)
  }
}

// Delete a todo
export const deleteTodo = async (req, res) => {
  const { id } = req.params

  try {
    await prisma.todo.delete({
      where: { id: parseInt(id), userId: req.userId }
    })
    res.send({ message: "Todo deleted" })
  } catch (err) {
    console.log(err.message)
    res.sendStatus(503)
  }
}
