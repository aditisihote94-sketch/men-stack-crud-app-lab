require("dotenv").config()

const express = require("express")
const mongoose = require("mongoose")
const methodOverride = require("method-override")

const Plant = require("./models/plant")

const app = express()

// VIEW ENGINE
app.set("view engine", "ejs")

// MIDDLEWARE
app.use(express.urlencoded({ extended: true }))
app.use(methodOverride("_method"))

// DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)

mongoose.connection.on("connected", () => {
  console.log("MongoDB Connected")
})

// HOME ROUTE
app.get("/", (req, res) => {
  res.redirect("/plants")
})


// =======================
// INDEX (Read all plants)
// =======================
app.get("/plants", async (req, res) => {

  const plants = await Plant.find()

  res.render("plants/index", { plants })

})


// =======================
// NEW (Form page)
// =======================
app.get("/plants/new", (req, res) => {

  res.render("plants/new")

})


// =======================
// CREATE
// =======================
app.post("/plants", async (req, res) => {

  await Plant.create(req.body)

  res.redirect("/plants")

})


// =======================
// SHOW
// =======================
app.get("/plants/:id", async (req, res) => {

  const plant = await Plant.findById(req.params.id)

  res.render("plants/show", { plant })

})


// =======================
// EDIT
// =======================
app.get("/plants/:id/edit", async (req, res) => {

  const plant = await Plant.findById(req.params.id)

  res.render("plants/edit", { plant })

})


// =======================
// UPDATE
// =======================
app.put("/plants/:id", async (req, res) => {

  await Plant.findByIdAndUpdate(req.params.id, req.body)

  res.redirect("/plants")

})


// =======================
// DELETE
// =======================
app.delete("/plants/:id", async (req, res) => {

  await Plant.findByIdAndDelete(req.params.id)

  res.redirect("/plants")

})


// SERVER
app.listen(3000, () => {
  console.log("Server running on port 3000")
})