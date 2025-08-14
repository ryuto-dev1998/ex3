import { Link } from "react-router-dom"

const Header = ()=>{
    return(
        <header >
            <h1>Task manager</h1>
            <nav>
                <Link to="/" className="me-4 text-black">Task</Link>
                <Link to='/add' className="me-4 text-black">Add Task</Link>
            </nav>
        </header>
    )
}

export default Header