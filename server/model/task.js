const mongoose = require('mongoose')
// ############################################# //
// ##### Task Model Setup #####
// ############################################# //

// Define Mongoose Schema Class
const Schema = mongoose.Schema;

// Create a Schema object for the Task model
// This schema defines the structure of task documents in the MongoDB collection.
const taskSchema = new Schema({
    title: { type: String, required: true  },
    completed: { type: Boolean, default:false },
    date: { type: String, required: true   }
});

// Create a Mongoose model from the taskSchema.
// This model provides an interface to interact with the 'tasks' collection in MongoDB.
// Mongoose automatically pluralizes "Task" to "tasks" for the collection name.
const Task = mongoose.model("Task", taskSchema);

module.exports = Task