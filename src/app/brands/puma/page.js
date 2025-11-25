'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function PumaStore() {
  const items = [
    { name: "Puma Tee", price: "$25.00", img: "/puma-tee.png" },
    { name: "Puma Hoodie", price: "$60.00", img: "/puma-hoodie.png" },
    { name: "Puma Cap", price: "$18.00", img: "/puma-cap.png" },
    { name: "Puma Sock Pack", price: "$12.00", img: "/puma-sock.png" },
    { name: "Puma Bag", price: "$40.00", img: "/puma-bag.png" },
  ];

  return (
    <div className="min-h-screen bg-black text-white">

      {/* HEADER */}
      <header className="w-full flex items-center justify-between px-10 py-5 border-b border-neutral-800">
        <h1 className="text-xl font-bold">PUMA STORE</h1>

        <nav className="flex gap-10 text-sm opacity-80">
          <button>All</button>
          <button>Sneakers</button>
          <button>Shirts</button>
        </nav>

        <div className="w-6 h-6 border border-white rounded-sm flex items-center justify-center text-xs opacity-60">
          🛒
        </div>
      </header>

      {/* TOP PRODUCTS SECTION */}
      <section className="grid grid-cols-3 gap-6 px-10 py-10">
<div className="col-span-2 bg-neutral-900 rounded-xl overflow-hidden h-[35rem]">
  <div className="relative w-full h-full bg-neutral-950">
    <Image
      src="/pumasignaure.png"
      alt="Puma Signature"
      fill
      className="object-cover"
    />
    {/* Text overlay without background */}
    <div className="absolute bottom-4 left-4 right-4 text-white">
      <h2 className="text-xl font-semibold">Puma Signature Shoe</h2>
      <p className="text-blue-400">$129.00</p>
      <button className="mt-3 px-5 py-2 bg-blue-600 rounded-lg">Shop</button>
    </div>
  </div>
</div>



        {/* TWO STACKED PRODUCTS */}
        <div className="flex flex-col gap-6">
          
   <div className="bg-neutral-900 rounded-xl overflow-hidden h-[17rem]"> 
  <div className="relative w-full h-full bg-neutral-950 rounded-lg">
    <Image
      src="/pumarunne.png"
      alt="Puma Runner"
      fill
      className="object-cover"
    />
    {/* Overlay text directly on image */}
    <div className="absolute bottom-2 left-2 right-2 text-white">
      <h2 className="text-lg font-semibold drop-shadow-lg">Puma Runner</h2>
      <p className="text-blue-400 drop-shadow-lg">$89.00</p>
    </div>
  </div>
</div>


          {/* Product 2 */}
<div className="bg-neutral-900 rounded-xl overflow-hidden h-[17rem]">
  <div className="relative w-full h-full bg-neutral-950 rounded-lg">
    <Image
      src="/pumatrain.png"
      alt="Puma Trainer"
      fill
      className="object-cover"
    />
    {/* Overlay text directly on image */}
    <div className="absolute bottom-2 left-2 right-2 text-white">
      <h2 className="text-lg font-semibold drop-shadow-lg">Puma Trainer</h2>
      <p className="text-blue-400 drop-shadow-lg">$99.00</p>
    </div>
  </div>
</div>

        </div>
      </section>

      {/* MOVING HORIZONTAL CAROUSEL */}
      <section className="w-full overflow-hidden py-10">
        <motion.div
          className="flex gap-10 px-10"
          animate={{ x: ["100%", "-100%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 20
          }}
        >
          {[...items, ...items].map((item, i) => (
            <div
              key={i}
              className="bg-neutral-900 rounded-xl p-5 min-w-[250px]"
            >
              <div className="relative w-full h-40 bg-neutral-950 rounded-lg overflow-hidden">
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="mt-3">{item.name}</h3>
              <p className="text-blue-400">{item.price}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-xs py-6 opacity-50">
        © 2025 PUMA STORE — All rights reserved.
      </footer>
    </div>
  );
}
