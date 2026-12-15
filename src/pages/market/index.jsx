
import './index.css'
import PageNotFoundProduts from '#pages/not_found_products/index.jsx'
import { useNavigate } from 'react-router'
import { useEffect, useState } from 'react'
import repository from '#repositories/products-repository-ipml.js'
import ProductComponent from '#components/productComponent/index.jsx'

function Market() {
  const navigate = useNavigate()

  const [products, setProducts] = useState([])

  async function foundProducts() {
    try {
      const result = await repository.findAll()
      setProducts(result)
    }
    catch (err) {
      alert(err.name)
      alert(err.message)
      alert(err.stack)
    }
  }

  useEffect(() => {
    foundProducts()
  }, [])

  return (
    <div id='pageMarket'>
      <button
        onClick={() => navigate('/createProduct')}
        id='buttonAddTask'
      >
        +
      </button>

      {products.length > 0
        ? products.map(({ id, name, points, description }) => (
          <ProductComponent 
            id={id}
            name={name}
            description={description}
            points={points}
            />
        ))
        : <PageNotFoundProduts />
      }
    </div>
  )
}

export default Market
