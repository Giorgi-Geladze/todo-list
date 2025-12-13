const express = require("express")
const route = express.Router()
const bodyparser = require("body-parser")
const mongoose =  require("mongoose")
const todoSchema = require("../models/todoSchema")


route.use(bodyparser.json())

async function addtodo(req, res){
    try {
        const value = req.body.text;
        const isCompleted = req.body.isCompleted;
        
        if (!value) console.log("input err");
         // throw new Error("input value couldn't get!");

        const lastTodo = await todoSchema.findOne().sort({ order: -1 }); //! ეს ordering-ის დამატების გამო // ისე არ ჭირდება

        const newTodo = new todoSchema({
            text: value,
            isCompleted: isCompleted,
            order: lastTodo ? lastTodo.order + 1 : 0 //! ეს ordering-ის დამატების გამო // ისე არ ჭირდება
        })

        const response = newTodo

        await newTodo.save()

        res.json({
          status: "succes",
          message: "data succesfully saved",
          data: response
        })
    } catch (error) {
        console.log(error);
        
        res.status(400).json({
            status: "failed adding data",
            message: "cannot data succesfully saved or get info from input"
        })
    }
}

async function getAlltodo(req, res) {
    try {
        // const response = await todoSchema.find().sort({ text: 1 })

        // const response = await todoSchema.find() //! ეს ჩვეულებრივ შემთხვევაში

        const response = await todoSchema.find().sort({ order: 1 }) //! ეს ordering-ის დამატების გამო
        
        res.status(200).json({
            status: "all todo has gotten",
            message: "all todo are succesfully has gotten",
            data: response
        })

    } catch (error) {
        console.log(error);
        
        res.status(400).json({
            status: "backend response error",
            message: "failed sending data to frontend"
        })
    }
}

async function getAlltodoSorted(req, res) {
    try {
        const response = await todoSchema.find().sort({ text: 1 })

        // const response = await todoSchema.find()
        
        res.status(200).json({
            status: "all todo has gotten",
            message: "all todo are succesfully has gotten",
            data: response
        })

    } catch (error) {
        console.log(error);
        
        res.status(400).json({
            status: "backend response error",
            message: "failed sending data to frontend"
        })
    }
}

async function deletetodo(req, res) {
    try {
        const data = await req.params.id
        const response = await todoSchema.findByIdAndDelete(data)
        
        if (!response.ok) throw new Error("error in deleting")

        res.status(200).json({
            status: "all todos is deleted!",
            message: "all todos is deleted!",
            data: response
        })
    } catch (error) {
        res.status(400).json({
            status: "failed deleting",
            message: "Error in deleting all todos"
        })  
    }
}

async function deleteAlltodo(req, res) {
    try {
        const response = await todoSchema.deleteMany()
        
        if (!response.ok) throw new Error("error in deleting")

        res.status(200).json({
            status: "all todos is deleted!",
            message: "all todos is deleted!",
            data: response
        })
    } catch (error) {
        res.status(400).json({
            status: "failed deleting",
            message: "Error in deleting all todos"
        })   
    }
}


async function completeToggle(req, res) {
    try {
        const data = req.params.id
        const response = await todoSchema.findOneAndUpdate({
            _id: data
        }, {
            isCompleted: req.body.isCompleted
        })

        if (!response) throw new Error("toggle ID not found!")

        res.status(200).json({
            status: "toggle is done",
            message: "isCompelete toggle worked",
            data: response
        })
    } catch (error) {
        res.status(400).json({
            status: "failed complete toggle",
            message: "isCompleted toggle error"
        })
        
    }
}

async function edittodo(req, res) {
    try {
        const data = req.params.id
        const response = await todoSchema.findByIdAndUpdate({
            _id: data
        }, {
            text: req.body.text
        })

        if(!response.ok) throw new Error("error in editing")
        
        res.status(200).json({
            status: "edited succesfully",
            message: "todo has been edited succesfully",
            data: response
        })
        } catch (error) {
        res.status(400).json({
            status: "editing error",
            message: "todo editing failed"
        })
    }
}

async function saveNewOrder(req, res) {
    try {
        const { order } = req.body;

        await Promise.all(
            order.map((id, index) =>
                todoSchema.findByIdAndUpdate(
                    id,
                    { order: index },
                    { new: true }
                )
            )
        );

        res.status(200).json({
            status: "success",
            message: "order updated"
        });
    } catch (error) {
        res.status(400).json({
            status: "failed",
            message: "order not changed",
            error: error.message
        });
    }
}



module.exports = {addtodo, getAlltodo, deletetodo, deleteAlltodo, completeToggle, edittodo, getAlltodoSorted, saveNewOrder}