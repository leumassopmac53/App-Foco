import { Outlet, useNavigate, useLocation } from 'react-router'
import { useState, useEffect } from 'react'
import './index.css'
import IconTask from '../../public/IconTask.jsx'
import IconMarket from '../../public/IconMarket.jsx'
import PointsComponent from '#components/pointsComponent/index.jsx'
import repository from '#repositories/tasks-repository-ipml.js'

function Layout() {
  const navigate = useNavigate()
  const location = useLocation()

  const [points, setPoints] = useState(0)

  const isTask = location.pathname === '/'
  const isMarket = location.pathname === '/market'

  async function getPoints() {
    const balance = await repository.getPointAccount()
    setPoints(balance.balance)
  }

  useEffect(()=>{getPoints()}, [])
  
  return (
    <div id="pageLayout">
      <header>
        <h1>Foco</h1>
        <div>
          <nav>
            <button
              onClick={() => navigate('/')}
              className={isTask ? 'active' : ''}>
              <IconTask
                color='var(--primary)' />
            </button>

            <button
              onClick={() => navigate('/market')}
              className={isMarket ? 'active' : ''}>
              <IconMarket
                color='var(--primary)' />
            </button>
          </nav>

          <PointsComponent points={points} size={24} />
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>© 2026</p>
      </footer>
    </div>
  )
}

export default Layout
