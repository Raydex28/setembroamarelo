"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Heart } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "#inicio", label: "Início" },
    { href: "#sobre", label: "Sobre" },
    { href: "#apoio", label: "Apoio" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#galeria", label: "Galeria" },
    { href: "#educativo", label: "Educativo" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="#inicio" className="flex items-center space-x-2 font-bold text-xl">
            <Heart className="w-6 h-6 text-primary fill-current" />
            <span className="text-primary">Setembro</span>
            <span className="text-secondary">Amarelo</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors duration-200 font-medium"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:188"
              className="bg-primary text-primary-foreground px-4 py-2 rounded-full font-semibold hover:bg-primary-dark transition-colors duration-200"
            >
              CVV 188
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-foreground hover:text-primary"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-foreground hover:text-primary transition-colors duration-200 font-medium py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="tel:188"
                className="bg-primary text-primary-foreground px-4 py-2 rounded-full font-semibold hover:bg-primary-dark transition-colors duration-200 text-center mt-4"
              >
                CVV 188 - Ligue Agora
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
