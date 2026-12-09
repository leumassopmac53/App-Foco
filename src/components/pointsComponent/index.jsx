import IconComponent from '../../public/iconCoin.jsx'
import './index.css'

function PointsComponent({points}) {
  return(<div id='pointsComponent'>
    <IconComponent size={36}/>
    <p>{points}</p>
  </div>)
}

export default PointsComponent