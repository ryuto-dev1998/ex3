const express = require('express');
const Task = require('../model/task')
// ############################################# //
// ##### Task API Routes Setup #####
// ############################################# //

// Create an Express Router instance to handle task-related routes.
const router = express.Router();

// Route to get all tasks from the database.
// Handles GET requests to '/api/tasks/'.
router.route("/")
    .get(async (req, res) => { // Added async
        try {
            const tasks = await Task.find(); // Added await
            res.json(tasks);
        } catch (err) {
            res.status(400).json("Error: " + err);
        }
    });

// Route to get a specific task by its ID.
// Handles GET requests to '/api/tasks/:id'.
router.route("/:id")
    .get(async (req, res) => { // Added async
        try {
            const task = await Task.findById(req.params.id); // Added await
            res.json(task);
        } catch (err) {
            res.status(400).json("Error: " + err);
        }
    });

// Route to add a new task to the database.
// Handles POST requests to '/api/tasks/add'.
router.route("/")
    .post(async (req, res) => { // Added async
        // Extract attributes from the request body.
        const title = req.body.title;
        const completed = req.body.completed;
        const date = req.body.date;

        // Create a new Task object using the extracted data.
        const newTask = new Task({
            title,
            completed,
            date
        });

        try {
            await newTask.save(); // Added await
            res.json("Task added!");
        } catch (err) {
            res.status(400).json("Error: " + err);
        }
    });

// Route to update an existing task by its ID.
// Handles PUT requests to '/api/tasks/update/:id'.
router.route("/:id")
    .put(async (req, res) => { // Added async
        try {
            const task = await Task.findById(req.params.id); // Added await
            if (!task) {
                return res.status(404).json("Error: Task not found");
            }

            // Update the task's attributes with data from the request body.
            task.title = req.body.title;
                task.completed = req.body.completed;
                task.date = req.body.date;

            await task.save(); // Added await
            res.json("Task updated!");
        } catch (err) {
            res.status(400).json("Error: " + err);
        }
    });

// Route to delete a task by its ID.
// Handles DELETE requests to '/api/tasks/delete/:id'.
router.route("/:id")
    .delete(async (req, res) => { // Added async
        try {
            const deletedTask = await Task.findByIdAndDelete(req.params.id); // Added await
            if (!deletedTask) {
                return res.status(404).json("Error: Task not found");
            }
            res.json("Task deleted.");
        } catch (err) {
            res.status(400).json("Error: " + err);
        }
    });

module.exports = router;