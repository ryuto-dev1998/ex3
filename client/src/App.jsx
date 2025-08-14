import './App.css'
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import "bootstrap/dist/css/bootstrap.min.css"; 
import Header from './components/header'
import CreateTask from './components/createTask';
import TaskPage from './components/taskPage';

function App() {

  return (
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/' element={<TaskPage/>}/>
      <Route path='/add' element={<CreateTask/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
