import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
const apiURL = import.meta.env.VITE_API_URL

const CreateTask = () => {
    const [title, setTitle] = useState('')
    const [completed, setCompleted] = useState(false)
    const [date, setDate] = useState('')

    const navigate = useNavigate()

    function handleCreate(e) {
        console.log("push button")
        e.preventDefault()
        const task = { 'title': title, 'completed': completed, 'date': date }
        console.log("task: "+task)
        axios.post(apiURL, task)
            .then(() => alert("Add successfully"))
            .then(() => navigate('/'))
            .catch(err => console.log(err))
    }
    return (
        <div className="container">
            <h2>Add New Task</h2>
            <form onSubmit={handleCreate} style={{ maxWidth: "500px", margin: "auto" }}>
                <label className="form-label">Title</label><br />
                <input type="text" name="title" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} /><br />
                <div className="form-check">
                    <input type="radio" name="completed" className="form-check-input" id="true" checked={completed==true} onChange={(e) => setCompleted(true)} />
                </div>
                <label className="form-label" htmlFor="true">Done</label>
                <div className="form-check">
                     <input type="radio" name="completed" className="form-check-input" id="false" checked={completed==false} onChange={(e) => setCompleted(false)} /><br />
                </div>
                <label className="form-label" htmlFor="false">Not Done</label>
               
                <label className="form-label">Date</label><br />
                <input type="date" name="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} /><br />
                <div className="d-flex justify-content-center">
                    <Link to='/' className='btn btn-secondary m-2'>Back</Link>
                    <button type="submit" className="btn btn-primary m-2">Add Product</button>
                </div>

            </form>

        </div>
    )
}
export default CreateTask