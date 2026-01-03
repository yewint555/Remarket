import React from 'react'

const SidebarProfile = () => {
  return (
    <div className="p-5 space-y-6">
      <div className="flex flex-col items-center border-b pb-6">
        <div className="w-16 h-16 bg-blue-600 rounded-full mb-3 flex items-center justify-center text-white text-xl font-bold">R</div>
        <h2 className="font-bold">ReMarket Shop</h2>
        <p className="text-gray-500 text-xs">Verified Seller</p>
      </div>
      <nav className="space-y-1">
        <button className="w-full text-left p-3 bg-blue-50 text-blue-600 rounded-lg font-medium">Home Feed</button>
        <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg">My Products</button>
        <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg">Shop Analytics</button>
      </nav>
    </div>
  )
}

export default SidebarProfile
