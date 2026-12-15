import './index.css'
import repository from '#repositories/products-repository-ipml.js'
import createAProduct from '#use-cases/create-Product.js'
import { useNavigate } from 'react-router'

function CreateTaskPage() {
  const navigate = useNavigate()
  
  async function create(event) {
    try {
      event.preventDefault()

      const form = new FormData(event.currentTarget)

      const product = {
        id: crypto.randomUUID(),
        name: form.get('name'),
        points: Number(form.get('points')),
        description: form.get('description'),
        category: form.get('category')
      }

      const result = await createAProduct(product, repository)

      if (!result.ok) alert(result.message)

      navigate('/market')
    }
    catch (err) {
      alert(err.name)
      alert(err.message)
      alert(err.stack)
    }
  }

  return (
    <div id="pageCreateProduct">
      <header>
        <h2>Criar Produto</h2>
      </header>
      <main>
        <form onSubmit={create} id="taskForm">
          <div>
            <label htmlFor="name">Nome</label>
            <input type="text" id="name" name="name" required />
          </div>
          <div>
            <label htmlFor="description">Descrição</label>
            <textarea type="text" id="description" name="description" required />
          </div>
          <div>
            <label htmlFor="category">Categoria</label>
            <input type="text" id="category" name="category" required />
          </div>
          <div>
            <label htmlFor="points">Pontos</label>
            <input type="number" id="points" name="points" min="0" required />
          </div>
          <button type="submit">Criar</button>
        </form>
      </main>
      <footer>
        <p>© 2026</p>
      </footer>
    </div>
  )
}

export default CreateTaskPage