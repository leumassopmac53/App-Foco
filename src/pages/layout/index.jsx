import { Outlet, useNavigate, useLocation } from 'react-router'
import {  useState } from 'react'
import './index.css'
import IconTask from '../../public/IconTask.jsx'
import IconMarket from '../../public/IconMarket.jsx'

function Layout() {
  const navigate = useNavigate()
  const location = useLocation()

  const isTask = location.pathname === '/'
  const isMarket = location.pathname === '/market'

  return (
    <div id="pageLayout">
      <header>
        <h1>Foco</h1>
        <nav>
          <button onClick={() => navigate('/')}>
            <IconTask color={isTask ? 
            'var(--primary)' : 
            'var(--primary-soft)'}/>
          </button>

          <button onClick={() => navigate('/market')}>
            <IconMarket color={isMarket ? 
            'var(--primary)' : 
            'var(--primary-soft)'}/>
          </button>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
      </footer>
    </div>
  )
}

export default Layout
