import React from 'react'
import SidebarProfile from '../features/profile/SidebarProfile'
import Navbar from '../componets/Navbar'
import { Outlet } from 'react-router-dom'
import OrderSidebar from '../features/orders/OrderSidebar'

const DashboardLayout = () => {
  return (
    <div className='flex h-screen bg-gray-50 overflow-hidden'>
      <aside className='w-64 border-r bg-white hidden lg:block'><SidebarProfile/></aside>
      <div className='flex-1 flex flex-col'>
        <Navbar/>
        <main className='flex-1 overflow-y-auto p-6 bg-[#fcfaf2]'>
            <div className='max-w-2xl mx-auto'>
                <Outlet/>
            </div>
        </main>
      </div>
      <aside className='w-80 border-l bg-white hidden xl:block'><OrderSidebar/></aside>
    </div>
  )
}

export default DashboardLayout


