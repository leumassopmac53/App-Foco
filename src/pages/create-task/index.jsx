import './index.css'
import repository from '#repositories/tasks-repository-ipml.js'
import createATask from '#use-cases/create-Task.js'
import { useState } from 'react'
import { useNavigate } from 'react-router'

function CreateTaskPage() {
  const navigate = useNavigate()
  
  const [error, setError] = useState('')

  async function create(event) {
    try {
      event.preventDefault()

      const form = new FormData(event.currentTarget)

      const task = {
        id: crypto.randomUUID(),
        title: form.get('title'),
        points: Number(form.get('points')),
        completed: false
      }

      const result = await createATask(task, repository)

      if(!result.ok) alert(result.message)

      navigate('/')
    }
    catch (err) {
      
    }
  }
  
  return (
    <div id="pageCreateTask">
      <header>
        <h2>Criar Tarefa</h2>
      </header>
      <main>
        <form id="taskForm" onSubmit={create}>
          <div>
            <label htmlFor="title">Título</label>
            <input type="text" id="title" name="title" required />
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