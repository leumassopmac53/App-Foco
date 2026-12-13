import './index.css'
import PageNotFoundProduts from '#pages/not_found_products/index.jsx'
import { useNavigate } from 'react-router'

function Market(){
  const navigate = useNavigate()
  
  return(<div id='pageMarket'>
    <button 
      onClick={()=> navigate('/createProduct')}
      id='buttonAddTask'>+</button>
    <PageNotFoundProduts/>
  </div>)
}

export default Market