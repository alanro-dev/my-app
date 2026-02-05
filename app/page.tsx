"use client";
import React, { useState } from 'react';

// 1. Mock Data
const PRODUCTS = [
  { id: 1, name: 'Vintage Denim Jacket', price: 89, image: 'https://via.placeholder.com/150' },
  { id: 2, name: 'Classic White Tee', price: 25, image: 'https://via.placeholder.com/150' },
  { id: 3, name: 'Urban Cargo Pants', price: 65, image: 'https://via.placeholder.com/150' },
];

export default function ClothingShop() {
  const [cart, setCart] = useState([]);


  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <header className="flex justify-between items-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800">THRDZ.</h1>
        <div className="bg-black text-white px-4 py-2 rounded-full">
          Cart
        </div>
      </header>

      <main>
        <h2 className="text-xl mb-6 font-semibold">New Arrivals</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-md mb-4" />
              <h3 className="text-lg font-medium">{product.name}</h3>
              <p className="text-gray-500 mb-4">${product.price}</p>
              <button 
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}