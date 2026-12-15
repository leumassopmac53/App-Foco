
import './index.css'
import IconComponent from '../pointsComponent/index.jsx'
import deleteATask from '#use-cases/delete-Task.js'
import completeATask from '#use-cases/complete-Task.js'
import { useNavigate } from 'react-router'
import { useRef } from 'react'
import repository from '#repositories/tasks-repository-ipml.js'

function TaskComponent({ id, title, points }) {
  const navigate = useNavigate()
  const clickTimer = useRef(null)

  async function delet() {
    try {
      const result = await deleteATask(id, repository)

      if (!result.ok) {
        alert(result.message)
        return
      }

      navigate(0)
    }
    catch (err) {
      alert(err.name)
      alert(err.message)
    }
  }

  async function complete() {
    try {
      const result = await completeATask(id, repository)

      if(!result.ok) {
        alert(result.message)
        return
      }
      
      navigate(0)
    }
    catch (err) {
      alert(err.name)
      alert(err.message)
      alert(err.stack)
    }
  }

  function handleClick() {
    if (clickTimer.current) {
      clearTimeout(clickTimer.current)
      clickTimer.current = null

      delet()
      return
    }

    clickTimer.current = setTimeout(() => {
      clickTimer.current = null
      complete()
    }, 250)
  }

  return (
    <div
      onClick={handleClick}
      key={id}
      id='componentTask'
    >
      <h2>{title}</h2>
      <IconComponent points={points} />
    </div>
  )
}

export default TaskComponent
