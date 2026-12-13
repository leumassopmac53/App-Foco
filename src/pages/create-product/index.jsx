import './index.css';

function CreateTaskPage() {
  return (
    <div id="pageCreateProduct">
      <header>
        <h2>Criar Produto</h2>
      </header>
      <main>
        <form id="taskForm">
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
  );
}

export default CreateTaskPage;