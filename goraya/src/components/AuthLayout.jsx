import { Outlet } from 'react-router-dom'

export const AuthLayout = () => {
  return (
    <div>
      <Outlet /> {/* Pages login/register sans banner */}
    </div>
  )
}