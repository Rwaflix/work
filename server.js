require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')

mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })

const studentSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  course: String,
  enrollmentDate: { type: Date, default: Date.now }
})

const Student = mongoose.model('Student', studentSchema)

const app = express()
app.use(express.json())

app.post('/students', async (req, res) => {
  try {
    const student = await Student.create(req.body)
    res.status(201).json(student)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})

app.get('/students', async (req, res) => {
  const students = await Student.find()
  res.json(students)
})

app.get('/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
    if (!student) return res.status(404).json({ error: 'Student not found' })
    res.json(student)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})

app.put('/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    if (!student) return res.status(404).json({ error: 'Student not found' })
    res.json(student)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})

app.delete('/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id)
    if (!student) return res.status(404).json({ error: 'Student not found' })
    res.json({ message: 'Student deleted' })
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})

app.listen(process.env.PORT || 3000)
