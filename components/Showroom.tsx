'use client'

import { motion } from 'framer-motion'

interface Product {
  id: number
  name: string
  category: string
  price: string
  image: string
}

export default function Showroom() {
  const products: Product[] = [
    {
      id: 1,
      name: 'River Dining Table',
      category: 'Jídelní stoly',
      price: 'Na dotaz',
      image: 'data:image/svg+xml,%3Csvg width=\'600\' height=\'600\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3ClinearGradient id=\'p1\' x1=\'0%25\' y1=\'0%25\' x2=\'100%25\' y2=\'100%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%238B4513\' /%3E%3Cstop offset=\'50%25\' style=\'stop-color:%236B8E9F\' /%3E%3Cstop offset=\'100%25\' style=\'stop-color:%238B4513\' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill=\'url(%23p1)\' width=\'600\' height=\'600\'/%3E%3C/svg%3E'
    },
    {
      id: 2,
      name: 'Ocean Coffee Table',
      category: 'Konferenční stolky',
      price: 'Na dotaz',
      image: 'data:image/svg+xml,%3Csvg width=\'600\' height=\'600\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3ClinearGradient id=\'p2\' x1=\'0%25\' y1=\'0%25\' x2=\'100%25\' y2=\'100%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%23654321\' /%3E%3Cstop offset=\'50%25\' style=\'stop-color:%23D4A574\' /%3E%3Cstop offset=\'100%25\' style=\'stop-color:%23654321\' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill=\'url(%23p2)\' width=\'600\' height=\'600\'/%3E%3C/svg%3E'
    },
    {
      id: 3,
      name: 'Aurora Desk',
      category: 'Pracovní stoly',
      price: 'Na dotaz',
      image: 'data:image/svg+xml,%3Csvg width=\'600\' height=\'600\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3CradialGradient id=\'p3\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%233D5A73\' /%3E%3Cstop offset=\'100%25\' style=\'stop-color:%23654321\' /%3E%3C/radialGradient%3E%3C/defs%3E%3Crect fill=\'url(%23p3)\' width=\'600\' height=\'600\'/%3E%3C/svg%3E'
    },
    {
      id: 4,
      name: 'Flow Shelf',
      category: 'Regály',
      price: 'Na dotaz',
      image: 'data:image/svg+xml,%3Csvg width=\'600\' height=\'600\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3ClinearGradient id=\'p4\' x1=\'0%25\' y1=\'50%25\' x2=\'100%25\' y2=\'50%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%232F4F4F\' /%3E%3Cstop offset=\'50%25\' style=\'stop-color:%236B8E9F\' /%3E%3Cstop offset=\'100%25\' style=\'stop-color:%232F4F4F\' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill=\'url(%23p4)\' width=\'600\' height=\'600\'/%3E%3C/svg%3E'
    },
    {
      id: 5,
      name: 'Harmony Nightstands',
      category: 'Noční stolky',
      price: 'Na dotaz',
      image: 'data:image/svg+xml,%3Csvg width=\'600\' height=\'600\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3ClinearGradient id=\'p5\' x1=\'0%25\' y1=\'0%25\' x2=\'100%25\' y2=\'100%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%23D4A574\' /%3E%3Cstop offset=\'50%25\' style=\'stop-color:%233D5A73\' /%3E%3Cstop offset=\'100%25\' style=\'stop-color:%23D4A574\' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill=\'url(%23p5)\' width=\'600\' height=\'600\'/%3E%3C/svg%3E'
    },
    {
      id: 6,
      name: 'Custom Piece',
      category: 'Na zakázku',
      price: 'Individuální',
      image: 'data:image/svg+xml,%3Csvg width=\'600\' height=\'600\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3CradialGradient id=\'p6\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%23D4A574;stop-opacity:0.8\' /%3E%3Cstop offset=\'50%25\' style=\'stop-color:%236B8E9F\' /%3E%3Cstop offset=\'100%25\' style=\'stop-color:%231a1a1a\' /%3E%3C/radialGradient%3E%3C/defs%3E%3Crect fill=\'url(%23p6)\' width=\'600\' height=\'600\'/%3E%3C/svg%3E'
    }
  ]

  return (
    <section className="py-32 bg-anthracite">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-light mb-6">Showroom</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Každý kus je uměleckým dílem, ne jen kusem nábytku
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-square mb-4">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url("${product.image}")` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-anthracite to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <button className="glassmorphism px-8 py-3 rounded-full text-white hover:bg-white/20 transition-all duration-300">
                    Zjistit více
                  </button>
                </div>
              </div>

              <div>
                <p className="text-sm text-amber uppercase tracking-wider mb-2">
                  {product.category}
                </p>
                <h3 className="text-2xl font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-400">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
