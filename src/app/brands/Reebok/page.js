'use client';

import Image from 'next/image';
import Link from 'next/link';

const products = [
  {
    id: 1,
    name: 'Reebok Classic Leather',
    price: '$90',
    img: '/reebok-classic-leather.png',
  },
  {
    id: 2,
    name: 'Reebok Zig Kinetica',
    price: '$130',
    img: '/reebok-zig-kinetica.png',
  },
  {
    id: 3,
    name: 'Reebok Nano X1',
    price: '$150',
    img: '/reebok-nano-x1.png',
  },
  {
    id: 4,
    name: 'Reebok Legacy Lifter',
    price: '$200',
    img: '/reebok-legacy-lifter.png',
  },
   {
    id: 5,
    name: 'Reebok Cardio Ultra',
    price: '$660',
    img: '/reebokclassic-leather.png',
  },
  {
    id: 6,
    name: 'Reebok Glide',
    price: '$490',
    img: '/reebokzig-kinetica.png',
  },
  {
    id: 7,
    name: 'Reebok Zig',
    price: '$1500',
    img: '/reeboknano-x1.png',
  },
  {
    id: 8,
    name: 'Reebok ClubC',
    price: '$500',
    img: '/reeboklegacy-lifter.png',
  },
];

export default function ReebokPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      {/* HEADER */}
      <header className="sticky top-0 bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold text-red-600">
            Reebok
          </Link>
          <nav className="hidden md:flex gap-10 text-gray-700 font-medium">
            <Link href="#" className="hover:text-red-600">All</Link>
            <Link href="#" className="hover:text-red-600">Shoes</Link>
            <Link href="#" className="hover:text-red-600">Clothing</Link>
            <Link href="#" className="hover:text-red-600">Collections</Link>
          </nav>
          <div className="hidden md:flex space-x-6 items-center text-gray-700">
            <button aria-label="Search" className="hover:text-red-600">
              🔍
            </button>
            <button aria-label="Cart" className="hover:text-red-600">
              🛒
            </button>
          </div>
          <button className="md:hidden text-gray-700">☰</button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative bg-red-600 text-white h-[400px] flex items-center justify-center px-6">
        <div className="max-w-4xl text-center">
          <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
            Embrace the Legacy. Elevate Your Performance.
          </h1>
          <p className="text-lg max-w-xl mx-auto mb-8">
            Discover Reebok’s latest styles and technology for athletes and everyday champions.
          </p>
          <Link
            href="#products"
            className="inline-block bg-white text-red-600 font-bold px-8 py-3 rounded shadow hover:bg-gray-100 transition"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold mb-8 text-center">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map(({ id, name, price, img }) => (
            <div key={id} className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition">
              <div className="relative w-full h-64">
                <Image
                  src={img}
                  alt={name}
                  fill
                  className="object-cover"
                  placeholder="blur"
                  blurDataURL="/placeholder.png"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold">{name}</h3>
                <p className="mt-2 text-red-600 font-bold">{price}</p>
                <button className="mt-4 w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-100 mt-auto py-12">
       <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 text-gray-700 items-start">

      
          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="hover:text-red-600">All Products</Link></li>
              <li><Link href="#" className="hover:text-red-600">Shoes</Link></li>
              <li><Link href="#" className="hover:text-red-600">Clothing</Link></li>
              <li><Link href="#" className="hover:text-red-600">Collections</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Help</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="hover:text-red-600">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-red-600">Shipping</Link></li>
              <li><Link href="#" className="hover:text-red-600">Returns</Link></li>
              <li><Link href="#" className="hover:text-red-600">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-red-600">Instagram</a>
              <a href="#" className="hover:text-red-600">Facebook</a>
              <a href="#" className="hover:text-red-600">Twitter</a>
            </div>
          </div>
        </div>
        <div className="text-center text-sm text-gray-500 mt-10">
          &copy; 2025 Reebok. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
