import './index.css'
import IconComponent from '../pointsComponent/index.jsx'

function TaskComponent({ id, title, points }) {
  return (<div id='componentTask' data-id={id}>
    <div>
      <h2>{title}</h2>
    </div>
    <IconComponent points={points} />
  </div>)
}

export default TaskComponent