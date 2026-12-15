
import './index.css'
import IconComponent from '../pointsComponent/index.jsx'
import sellAProduct from '#use-cases/sell-Product.js'
import deleteAProduct from '#use-cases/delete-Product.js'
import repository from '#repositories/products-repository-ipml.js'
import { useNavigate } from 'react-router'
import { useRef } from 'react'

function MarketComponent({ id, name, points, description }) {
  const navigate = useNavigate()
  const clickTimer = useRef(null)

  async function delet() {
    try {
      const result = await deleteAProduct(id, repository)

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

  async function sell() {
    try {
      const result = await sellAProduct(id, repository)

      if (!result.ok) {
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
      sell()
    }, 250)
  }

  return (
    <div
      onClick={handleClick}
      id='componentMarket'
      key={id}
    >
      <section>
        <h2>{name}</h2>
        <p>{description}</p>
      </section>

      <section>
        <IconComponent points={points} />
      </section>
    </div>
  )
}

export default MarketComponent
