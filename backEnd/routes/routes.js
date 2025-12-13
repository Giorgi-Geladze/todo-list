const todoController = require("../controllers/todoController")
const express = require("express")
const router = express.Router()


router.post("/", todoController.addtodo)
router.get("/", todoController.getAlltodo)
router.get("/sort", todoController.getAlltodoSorted)
router.delete("/:id", todoController.deletetodo)
router.delete("/", todoController.deleteAlltodo)
router.patch("/:id/toggle", todoController.completeToggle)
router.patch("/:id/edit", todoController.edittodo)
router.patch("/reorder", todoController.saveNewOrder)


module.exports = router