'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useMemo } from 'react';

const productGroups = {
  Women: [
    {
      id: 1,
      name: "Nike Air Max 270",
      price: "$150",
      image: "/nike-airmax270.jpg",
      href: "/nike/airmax270",
    },
    {
      id: 2,
      name: "Nike React Infinity",
      price: "$160",
      image: "/nike-react-infinity.jpg",
      href: "/nike/react-infinity",
    },
    {
      id: 3,
      name: "Nike Air Zoom Pegasus",
      price: "$130",
      image: "/nike-pegasus.jpg",
      href: "/nike/pegasus",
    },
    {
      id: 4,
      name: "Nike Free RN",
      price: "$120",
      image: "/nike-free-rn.jpg",
      href: "/nike/free-rn",
    },
  ],
  Men: [
    {
      id: 5,
      name: "Nike Air Force 1",
      price: "$120",
      image: "/nike-airforce1.jpg",
      href: "/nike/airforce1",
    },
    {
      id: 6,
      name: "Nike ZoomX Vaporfly",
      price: "$250",
      image: "/nike-zoomx-vaporfly.jpg",
      href: "/nike/zoomx-vaporfly",
    },
    {
      id: 7,
      name: "Nike Air VaporMax",
      price: "$200",
      image: "/nike-vapormax.jpg",
      href: "/nike/vapormax",
    },
    {
      id: 8,
      name: "Nike SB Dunk",
      price: "$110",
      image: "/nike-sb-dunk.jpg",
      href: "/nike/sb-dunk",
    },
  ],
  Kids: [
    {
      id: 9,
      name: "Nike Team Hustle",
      price: "$70",
      image: "/nike-team-hustle.jpg",
      href: "/nike/team-hustle",
    },
    {
      id: 10,
      name: "Nike Pico 5",
      price: "$50",
      image: "/nike-pico5.jpg",
      href: "/nike/pico5",
    },
    {
      id: 11,
      name: "Nike Flex Runner",
      price: "$60",
      image: "/nike-flex-runner.jpg",
      href: "/nike/flex-runner",
    },
    {
      id: 12,
      name: "Nike Star Runner",
      price: "$55",
      image: "/nike-star-runner.jpg",
      href: "/nike/star-runner",
    },
  ],
};

export default function NikePage() {
  const [searchTerm, setSearchTerm] = useState('');

  // Filtered products grouped by category
  const filteredGroups = useMemo(() => {
    if (!searchTerm.trim()) return productGroups;

    const lowerSearch = searchTerm.toLowerCase();

    const result = {};

    for (const [category, products] of Object.entries(productGroups)) {
      const filtered = products.filter(p =>
        p.name.toLowerCase().includes(lowerSearch)
      );
      if (filtered.length > 0) {
        result[category] = filtered;
      }
    }
    return result;
  }, [searchTerm]);

  return (
    <div className="min-h-screen flex flex-col">

      {/* HEADER */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-gray-900">
            Nike
          </Link>

          <nav className="flex space-x-8 text-gray-700 font-medium">
            <Link href="/nike/all" className="hover:text-gray-900">All</Link>
            <Link href="/nike/shoes" className="hover:text-gray-900">Shoes</Link>
            <Link href="/nike/shirts" className="hover:text-gray-900">Shirts</Link>
            <Link href="/nike/collections" className="hover:text-gray-900">Collections</Link>
          </nav>

          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="border border-gray-300 rounded-md py-1 px-3 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search products"
            />
            <button
              type="button"
              className="absolute right-2 top-1 text-gray-500 hover:text-gray-900"
              onClick={() => setSearchTerm('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          </div>

          <Link href="/cart" className="text-gray-700 hover:text-gray-900 ml-4">
            🛒
          </Link>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-grow bg-white py-10 px-6 max-w-7xl mx-auto">

        <h1 className="text-center text-4xl font-bold text-gray-900 mb-12">
          Explore Our Products
        </h1>

        {Object.entries(filteredGroups).length === 0 ? (
          <p className="text-center text-gray-600 text-lg">No products found.</p>
        ) : (
          Object.entries(filteredGroups).map(([category, products]) => (
            <section key={category} className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-gray-900">{category}</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {products.map(({ id, name, price, image, href }) => (
                  <Link
                    key={id}
                    href={href}
                    className="group block rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="relative w-full h-72">
                      <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 bg-white">
                      <h3 className="text-lg font-semibold">{name}</h3>
                      <p className="mt-2 text-red-600 font-bold">{price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-gray-50 text-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Column 1: Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <form className="flex flex-col sm:flex-row sm:space-x--7">
              <input
                type="email"
                placeholder="Your email"
                className="flex-grow px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
              <button
                type="submit"
                className="mt-2 sm:mt-0 px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Column 2: Shop Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Shop</h3>
            <ul className="space-y-2">
              <li><Link href="/nike/all" className="hover:text-gray-900">All Products</Link></li>
              <li><Link href="/nike/shoes" className="hover:text-gray-900">Shoes</Link></li>
              <li><Link href="/nike/shirts" className="hover:text-gray-900">Shirts</Link></li>
              <li><Link href="/nike/collections" className="hover:text-gray-900">Collections</Link></li>
            </ul>
          </div>

          {/* Column 3: Help Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Help</h3>
            <ul className="space-y-2">
              <li><Link href="/shipping" className="hover:text-gray-900">Shipping</Link></li>
              <li><Link href="/returns" className="hover:text-gray-900">Returns</Link></li>
              <li><Link href="/faq" className="hover:text-gray-900">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-gray-900">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 4: Social / Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-gray-900">Facebook</a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-gray-900">Twitter</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-gray-900">Instagram</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-6 py-4 text-center text-sm text-gray-500">
          © 2025 Nike. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
