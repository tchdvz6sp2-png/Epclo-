'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section className="py-32 bg-gradient-to-b from-black to-anthracite relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-smokyBlue rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-light mb-6">
              Pojďme vytvořit váš unikát
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Kus přírody, který neustrne
            </p>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glassmorphism rounded-3xl p-8 md:p-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-sm text-gray-400 mb-2 uppercase tracking-wider">
                  Jméno
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber transition-colors duration-300"
                  placeholder="Vaše jméno"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm text-gray-400 mb-2 uppercase tracking-wider">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber transition-colors duration-300"
                  placeholder="vas@email.cz"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="phone" className="block text-sm text-gray-400 mb-2 uppercase tracking-wider">
                Telefon
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber transition-colors duration-300"
                placeholder="+420 123 456 789"
              />
            </div>

            <div className="mb-8">
              <label htmlFor="message" className="block text-sm text-gray-400 mb-2 uppercase tracking-wider">
                Vaše vize
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber transition-colors duration-300 resize-none"
                placeholder="Popište nám svou představu o vašem unikátním kusu nábytku..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber to-smokyBlue text-white py-4 rounded-lg font-semibold uppercase tracking-wider hover:shadow-lg hover:shadow-amber/50 transition-all duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10">
                {isSubmitted ? 'Děkujeme za zprávu!' : 'Odeslat poptávku'}
              </span>
              <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <p className="text-gray-400 mb-4">Nebo nás kontaktujte přímo:</p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-lg">
              <a href="mailto:info@epclo.cz" className="text-amber hover:text-white transition-colors duration-300">
                info@epclo.cz
              </a>
              <span className="hidden md:inline text-gray-600">|</span>
              <a href="tel:+420123456789" className="text-amber hover:text-white transition-colors duration-300">
                +420 123 456 789
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
