import './index.css'
import IconComponent from '../pointsComponent/index.jsx'

function MarketComponent({ id, name, points, description }) {
  return (<div id='componentMarket' data-id={id}>
    <section>
      <h2>{name}</h2>
      <p>{description}</p>
    </section>
    <section>
      <IconComponent points={points} />
    </section>
  </div>)
}

export default MarketComponent