import { Outlet } from 'react-router-dom'

import Header from '@/components/header/Header'

const Layout = () => {

  return (
    <main className='flex flex-col h-dvh'>
      <div className='shrink-0'>
        <Header />
      </div>

      <div className='min-h-0 flex-1 overflow-y-auto pb-24 md:pb-0'>
        <Outlet />
      </div>
    </main>
  )
}

export default Layout