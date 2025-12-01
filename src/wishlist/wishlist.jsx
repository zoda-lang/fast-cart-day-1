import React from 'react'
import surhak from "../assets/Frame 611 (1).png"
const Wishlist = () => {
  return (
      <div className="max-w-7xl mx-auto px-4 py-16">

        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold">Wishlist (4)</h2>
          <button className="border border-gray-300 px-10 py-3 rounded hover:bg-gray-50 transition">
            Move All To Bag
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <div className="bg-white rounded-lg overflow-hidden group relative">
            <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 text-xs font-bold rounded">
              -35%
            </div>
            <button className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full shadow flex items-center justify-center hover:bg-gray-100">
              Trash
            </button>
            <div className="h-64 bg-gray-100 flex items-center justify-center p-8">
              <img src={surhak} alt="Gucci bag" className="max-h-full object-contain" />
            </div>
            <div className="bg-black text-white text-center py-3 cursor-pointer hover:bg-gray-900 transition">
              Add To Cart
            </div>
            <div className="p-4">
              <h3 className="font-medium text-sm">Gucci duffle bag</h3>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-red-500 font-bold">$960</span>
                <span className="text-gray-400 line-through text-sm">$1160</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg overflow-hidden group relative">
            <button className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full shadow flex items-center justify-center hover:bg-gray-100">
              Trash
            </button>
            <div className="h-64 bg-gray-100 flex items-center justify-center p-8">
              <img src={surhak} alt="CPU Cooler" className="max-h-full object-contain" />
            </div>
            <div className="bg-black text-white text-center py-3 cursor-pointer hover:bg-gray-900 transition">
              Add To Cart
            </div>
            <div className="p-4">
              <h3 className="font-medium text-sm">RGB liquid CPU Cooler</h3>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-red-500 font-bold">$1960</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg overflow-hidden group relative">
            <button className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full shadow flex items-center justify-center hover:bg-gray-100">
              Trash
            </button>
            <div className="h-64 bg-gray-100 flex items-center justify-center p-8">
              <img src={surhak} alt="Gamepad" className="max-h-full object-contain" />
            </div>
            <div className="bg-black text-white text-center py-3 cursor-pointer hover:bg-gray-900 transition">
              Add To Cart
            </div>
            <div className="p-4">
              <h3 className="font-medium text-sm">GP11 Shooter USB Gamepad</h3>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-red-500 font-bold">$550</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg overflow-hidden group relative">
            <button className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full shadow flex items-center justify-center hover:bg-gray-100">
              Trash
            </button>
            <div className="h-64 bg-gray-100 flex items-center justify-center p-8">
              <img src={surhak} alt="Jacket" className="max-h-full object-contain" />
            </div>
            <div className="bg-black text-white text-center py-3 cursor-pointer hover:bg-gray-900 transition">
              Add To Cart
            </div>
            <div className="p-4">
              <h3 className="font-medium text-sm">Quilted Satin Jacket</h3>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-red-500 font-bold">$750</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <div className="w-5 h-10 bg-red-500 rounded"></div>
            <span className="text-red-500 font-semibold">Just For You</span>
          </div>
          <button className="border border-gray-300 px-10 py-3 rounded hover:bg-gray-50 transition">
            See All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-white rounded-lg overflow-hidden group relative">
            <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 text-xs font-bold rounded">
              -35%
            </div>
            <div className="h-64 bg-gray-100 flex items-center justify-center p-8">
              <img src={surhak} alt="Laptop" className="max-h-full object-contain" />
            </div>
            <div className="bg-black text-white text-center py-3 cursor-pointer hover:bg-gray-900 transition">
              Add To Cart
            </div>
            <div className="p-4">
              <h3 className="font-medium text-sm">ASUS FHD Gaming Laptop</h3>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-red-500 font-bold">$960</span>
                <span className="text-gray-400 line-through text-sm">$1160</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-yellow-400">★★★★★</span>
                <span className="text-gray-500 text-sm">(65)</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg overflow-hidden group relative">
            <div className="h-64 bg-gray-100 flex items-center justify-center p-8">
              <img src={surhak} alt="Monitor" className="max-h-full object-contain" />
            </div>
            <div className="bg-black text-white text-center py-3 cursor-pointer hover:bg-gray-900 transition">
              Add To Cart
            </div>
            <div className="p-4">
              <h3 className="font-medium text-sm">IPS LCD Gaming Monitor</h3>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-red-500 font-bold">$1160</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-yellow-400">★★★★★</span>
                <span className="text-gray-500 text-sm">(65)</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg overflow-hidden group relative">
            <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1 text-xs font-bold rounded">
              NEW
            </div>
            <div className="h-64 bg-gray-100 flex items-center justify-center p-8">
              <img src={surhak} alt="Gamepad" className="max-h-full object-contain" />
            </div>
            <div className="bg-black text-white text-center py-3 cursor-pointer hover:bg-gray-900 transition">
              Add To Cart
            </div>
            <div className="p-4">
              <h3 className="font-medium text-sm">HAVIT HV-G92 Gamepad</h3>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-red-500 font-bold">$560</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-yellow-400">★★★★★</span>
                <span className="text-gray-500 text-sm">(65)</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg overflow-hidden group relative">
            <div className="h-64 bg-gray-100 flex items-center justify-center p-8">
              <img src={surhak} alt="Keyboard" className="max-h-full object-contain" />
            </div>
            <div className="bg-black text-white text-center py-3 cursor-pointer hover:bg-gray-900 transition">
              Add To Cart
            </div>
            <div className="p-4">
              <h3 className="font-medium text-sm">AK-900 Wired Keyboard</h3>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-red-500 font-bold">$200</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-yellow-400">★★★★★</span>
                <span className="text-gray-500 text-sm">(65)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}

export default Wishlist
