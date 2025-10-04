import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import prisma from '../prismaClient.js'

export const register = async (req, res) => {
  const { username, password } = req.body
  const hashedPassword = bcrypt.hashSync(password, 8)

  try {
    const user = await prisma.user.create({
      data: { username, password: hashedPassword }
    })

    await prisma.todo.create({
      data: { task: 'Hello :) Add your first todo!', userId: user.id }
    })

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' })
    res.json({ token })
  } catch (err) {
    console.log(err.message)
    res.sendStatus(503)
  }
}

export const login = async (req, res) => {
  const { username, password } = req.body

  try {
    const user = await prisma.user.findUnique({ where: { username } })
    if (!user) return res.status(404).send({ message: "User not found" })

    const passwordIsValid = bcrypt.compareSync(password, user.password)
    if (!passwordIsValid) return res.status(401).send({ message: "Invalid password" })

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' })
    res.json({ token })
  } catch (err) {
    console.log(err.message)
    res.sendStatus(503)
  }
}
