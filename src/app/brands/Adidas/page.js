'use client';

import Image from 'next/image';
import Link from 'next/link';

const products = [
  {
    id: 1,
    name: 'Adidas Ultraboost',
    price: '$180',
    img: '/adidas-ultraboost.png',
  },
  {
    id: 2,
    name: 'Adidas NMD',
    price: '$140',
    img: '/adidas-nmd.png',
  },
  {
    id: 3,
    name: 'Adidas Superstar',
    price: '$120',
    img: '/adidas-superstar.png',
  },
  {
    id: 4,
    name: 'Adidas Gazelle',
    price: '$100',
    img: '/adidas-gazelle.png',
  },
  {
    id: 5,
    name: 'Adidas Stan Smith',
    price: '$110',
    img: '/adidas-stansmith.png',
  },
  {
    id: 6,
    name: 'Adidas ZX 2K',
    price: '$150',
    img: '/adidas-zx2k.png',
  },
];

export default function AdidasPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b1f11] via-[#142a17] to-[#0a1b10] text-white font-sans flex flex-col">
      
      {/* Header */}
      <header className="flex items-center px-10 py-6 border-b border-gray-800">
        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-wide cursor-pointer select-none">
            Adidas
          </h1>
        </div>
        <nav className="space-x-8 text-gray-300 text-sm">
          <Link href="#" className="hover:text-white">Home</Link>
          <Link href="#" className="hover:text-white">Products</Link>
          <Link href="#" className="hover:text-white">About</Link>
          <Link href="#" className="hover:text-white">Contact</Link>
        </nav>
      </header>

      {/* Hero */}
      <main className="flex-grow px-6 md:px-12">
        <section className="flex flex-col items-center text-center py-16 max-w-5xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-extrabold mb-6 leading-tight drop-shadow-lg whitespace-nowrap">
            Adidas Innovates For You
          </h2>
          <p className="max-w-3xl text-gray-300 text-lg md:text-xl mb-12">
            Discover Adidas’ cutting-edge designs and latest collections made to empower your every move.
          </p>
          <Link
            href="/explore"
            className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-lg font-semibold shadow-lg transition"
          >
            Explore Products
          </Link>
        </section>

        {/* Products Grid */}
        <section className="max-w-7xl mx-auto py-16">
          <h3 className="text-3xl font-semibold mb-10 text-center">Our Top Picks</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {products.map(({ id, name, price, img }) => (
              <div
                key={id}
                className="bg-[#111] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="relative w-full h-64">
                  <Image
                    src={img}
                    alt={name}
                    fill
                    className="object-cover"
                    priority={id === 1}
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-2">{name}</h4>
                  <p className="text-green-400 font-bold">{price}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-10 py-8 flex justify-between text-sm text-gray-400">
        <div>© 2025 Adidas. All rights reserved.</div>
        <div className="space-x-6">
          <a href="#" className="hover:text-white">Instagram</a>
          <a href="#" className="hover:text-white">Facebook</a>
          <a href="#" className="hover:text-white">Twitter</a>
        </div>
      </footer>
    </div>
  );
}
