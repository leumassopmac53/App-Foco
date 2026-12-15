import './index.css'
import PageNotFoundTask from '#pages/not_found_tasks/index.jsx'
import { useNavigate } from 'react-router'
import { useEffect, useState } from 'react'
import TaskComponent from '#components/taskComponent/index.jsx'
import repository from '#repositories/tasks-repository-ipml.js'


function Tasks() {
  const navigate = useNavigate()

  const [tasks, setTasks] = useState([])

  async function foundTasks() {
    try {
      const tasksData = await repository.findAll()

      setTasks(tasksData)
    }
    catch (err) {
      alert(err)
    }
  }

  useEffect(()=>{
    foundTasks()
  }, [])
  
  return (<div id='pageTasks'>
    <button
      onClick={() => { navigate('/createTask') }}
      id='buttonAddTask'>+</button>
    {
      tasks.length
        ? tasks.map(({ id, title, points }) => (
          <TaskComponent
            key={id}
            id={id}
            title={title}
            points={points}
          />
        ))
        : <PageNotFoundTask/>
    }
  </div>)
}

export default Tasks