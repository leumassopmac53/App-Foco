import './index.css';

function CreateTaskPage() {
  return (
    <div id="pageCreateTask">
      <header>
        <h2>Criar Tarefa</h2>
      </header>
      <main>
        <form id="taskForm">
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
  );
}

export default CreateTaskPage;