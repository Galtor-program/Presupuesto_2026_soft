import { Outlet } from 'react-router-dom'
import Header from '../../components/layout/Header'
import MainContainer from '../../components/layout/MainContainer'

function AppLayout() {
  return (
    <div className="app-shell">
      <Header />
      <MainContainer>
        <Outlet />
      </MainContainer>
    </div>
  )
}

export default AppLayout