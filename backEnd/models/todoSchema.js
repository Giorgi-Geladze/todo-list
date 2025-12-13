const mongoose = require("mongoose")
const {Schema} = mongoose


const TodoSchema = new Schema({
    text: String,
    isCompleted: {type: Boolean, default: false},
    order: {type: Number, default: 0} //! ეს ordering-ისთვის დავამატეთ, ისე არაა საჭირო
}, {
    timestamps: true
})

const todoSchema = mongoose.model("Todos", TodoSchema)

module.exports = todoSchema;