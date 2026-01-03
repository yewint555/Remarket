import React from 'react'

const OrderedPostFeed = () => {
  return (
    <div>
      <div className="space-y-4">
      <h2 className="text-xl font-bold">Ordered Posts</h2>
      <div className="bg-white p-4 rounded-2xl border flex gap-4">
        <div className="w-20 h-20 bg-blue-50 rounded-lg flex items-center justify-center text-blue-300">Image</div>
        <div>
          <p className="font-bold">T shirt (Used)</p>
          <p className="text-blue-600 text-sm font-bold">12,000 MMK</p>
          <span className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded mt-2 inline-block font-bold">Ordered</span>
        </div>
      </div>
    </div>
    </div>
  )
}

export default OrderedPostFeed
