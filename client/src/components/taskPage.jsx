import { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

const apiURL = import.meta.env.VITE_API_URL

const TaskCard = ({ task, handleDelete }) => {
    return (
        <div className='card'>
            <p>Title: {task.title}</p>
            <p>Completed: {task.completed ? "Done" : "Not Done"}</p>
            <p>Date: {task.date}</p>
            <button onClick={() => handleDelete(task._id)} style={{ width: "100px" }}>Delete</button>
        </div>
    )
}

const TaskPage = () => {
    const [tasks, setTasks] = useState([])
    const [fillter, setFillter] = useState("all")
    const [search,setSearch] =useState("")
    const { id } = useParams()
    useEffect(() => {
        axios.get(apiURL)
            .then(res => setTasks(res.data))
            .catch(err => console.log(err))
    }, [])
    function handleDelete(id) {
        axios.delete(`${apiURL}/${id}`)
            .then(() => {
                alert("Deleted successfully")
                setTasks(tasks.filter(task => task._id != id))
            })
            .catch(err => console.log(err))
    }
    return (
        <div className='container m-4'>
            <h2>Task List</h2>
            <div className='d-flex justify-content-end me-4' value={fillter} onChange={(e) => setFillter(e.target.value)}>
                <input type='text' className='form-control w-50' placeholder='seach by title' value={search} onChange={(e)=>setSearch(e.target.value)}/>
                <select className='form-select w-auto'>
                    <option value="all">All</option>
                    <option value="done">Done</option>
                    <option value="notDone">Not Done</option>
                </select>
            </div>
            <div className='me-4'>
                 {tasks.filter(task=>{
                 if(!search.trim()) return true
                 return task.title.toLowerCase().includes(search.toLowerCase().trim)
                 }).filter(task=>{
                if(fillter=="all") return true;
                if(fillter=="done") return task.completed;
                if(fillter=="notDone") return !task.completed
                return true
            }).map(task => <TaskCard key={task._id} task={task} handleDelete={handleDelete} />)}
            </div>
        </div>
    )
}

export default TaskPage