const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
const PORT = 3333

app.use(express.json())
app.use(cors())

// Connect to MongoDB
mongoose.connect("mongodb+srv://aneesfathima:Anees316@cluster0.lgmbkho.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => {
    console.log("✅ Connected to MongoDB")
  })
  .catch((error) => {
    console.log("❌ MongoDB connection error:", error)
  })

// Schema & Model
const expenseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  }
})

const Expense = mongoose.model("Expense", expenseSchema)

// Routes
app.get("/", (req, res) => {
  res.send("Hello World")
})

// POST → Add new expense
app.post("/post", async (req, res) => {
  try {
    const { title, amount } = req.body
    const newExpense = new Expense({ title, amount })
    await newExpense.save()
    res.json({ message: "Expense created successfully", expense: newExpense })
  } catch (error) {
    res.status(500).json({ message: "Error creating expense", error: error.message })
  }
})

// GET → Fetch all expenses
app.get("/get", async (req, res) => {
  try {
    const expenses = await Expense.find()
    res.json(expenses)
  } catch (error) {
    res.status(500).json({ message: "Error fetching expenses", error: error.message })
  }
})

// DELETE → Remove expense by ID
app.delete("/delete/:id", async (req, res) => {
  try {
    const { id } = req.params
    const deletedExpense = await Expense.findByIdAndDelete(id)

    if (!deletedExpense) {
      return res.status(404).json({ message: "Expense not found" })
    }

    res.json({ message: "Expense deleted successfully" })
  } catch (error) {
    res.status(500).json({ message: "Error deleting expense", error: error.message })
  }
})

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`)
})
