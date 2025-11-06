import { Outlet } from 'react-router-dom'
import { Banner } from './Banner'

export const Layout = () => {
  return (
    <div>
      <Banner />
      <main>
        <Outlet /> 
      </main>
    </div>
  )
}