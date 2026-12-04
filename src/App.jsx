import { Routes, Route } from 'react-router'
import Layout from './pages/layout/index.jsx'
import Tasks from './pages/tasks/index.jsx'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Tasks />} />
      </Route>
    </Routes>
  )
}

export default App