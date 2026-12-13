import './index.css'
import PageNotFoundTask from '#pages/not_found_tasks/index.jsx'
import { useNavigate } from 'react-router'
import taskComponent from '#components/taskComponent/index.jsx'

function Tasks(){
  const navigate = useNavigate()
  
  return(<div id='pageTasks'>
    <button 
      onClick={()=>{navigate('/createTask')}}
      id='buttonAddTask'>+</button>
    <PageNotFoundTask/>
  </div>)
}

export default Tasks