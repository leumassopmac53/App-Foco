import { Routes, Route } from 'react-router'
import Layout from './pages/layout/index.jsx'
import Tasks from './pages/tasks/index.jsx'
import Market from './pages/market/index.jsx'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Tasks />} />
        <Route path='/market' element={<Market />} />
      </Route>
    </Routes>
  )
}

export default App