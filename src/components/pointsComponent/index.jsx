import IconComponent from '../../public/iconCoin.jsx'
import './index.css'

function PointsComponent({points, size = 32}) {
  return(<div id='pointsComponent'>
    <IconComponent size={size}/>
    <p>{points}</p>
  </div>)
}

export default PointsComponent