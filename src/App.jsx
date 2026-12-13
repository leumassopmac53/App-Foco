import { Routes, Route } from 'react-router'
import Layout from '#pages/layout/index.jsx'
import Tasks from '#pages/tasks/index.jsx'
import Market from '#pages/market/index.jsx'
import CreateTask from '#pages/create-task/index.jsx'
import CreateProduct from '#pages/create-product/index.jsx'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Tasks />} />
        <Route path='/market' element={<Market />} />
      </Route>
      <Route path='/createTask'  element={<CreateTask />} />
      <Route path='/CreateProduct'  element={<CreateProduct />} />
    </Routes>
  )
}

export default App