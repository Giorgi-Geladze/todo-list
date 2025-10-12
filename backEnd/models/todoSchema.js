const mongoose = require("mongoose")
const {Schema} = mongoose


const TodoSchema = new Schema({
    text: String,
    isCompleted: {type: Boolean, default: false}
}, {
    timestamps: true
})

const  todoSchema = mongoose.model("Todos", TodoSchema)

module.exports = todoSchema;