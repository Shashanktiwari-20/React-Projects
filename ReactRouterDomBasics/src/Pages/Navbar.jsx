import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Snowflake, Sparkles } from 'lucide-react'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Others', path: '/others' },
  ]

  return (
    <nav className='sticky top-0 z-50 w-full border-b border-sky-200/10 bg-[#020617]/80 backdrop-blur-xl'>

      <div className='mx-auto flex h-[10vh] min-h-[70px] max-w-7xl items-center justify-between px-5 md:px-10'>

        {/* Logo */}
        <Link
          to='/'
          onClick={() => setMenuOpen(false)}
          className='group flex items-center gap-3'
        >
          <div className='relative flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200/20 bg-sky-300/10 text-sky-200 transition duration-300 group-hover:border-sky-300/50 group-hover:bg-sky-300 group-hover:text-slate-950'>
            <Snowflake size={21} />
          </div>

          <div>
            <h2 className='text-sm font-bold tracking-[0.15em] text-slate-100 sm:text-base'>
              MULTIVERSE
            </h2>

            <p className='text-[9px] tracking-[0.3em] text-sky-300 sm:text-[10px]'>
              OF SHASHANK
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className='hidden items-center gap-8 lg:flex'>

          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium transition-all duration-300
                after:absolute after:bottom-0 after:left-0 after:h-[1px]
                after:bg-sky-300 after:transition-all after:duration-300
                ${
                  isActive
                    ? 'text-sky-300 after:w-full'
                    : 'text-slate-400 after:w-0 hover:text-slate-100 hover:after:w-full'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

        </div>

        {/* Right Decoration */}
        <div className='hidden items-center gap-2 text-slate-500 lg:flex'>
          <Sparkles size={15} className='text-sky-300' />

          <span className='text-xs uppercase tracking-[0.2em]'>
            Winter Lord
          </span>
        </div>

        {/* Mobile Menu */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className='rounded-xl border border-sky-200/10 bg-white/[0.03] p-2 text-slate-200 transition hover:border-sky-300/40 hover:text-sky-300 lg:hidden'
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className='border-t border-sky-200/10 bg-[#020617]/95 px-6 py-6 backdrop-blur-xl lg:hidden'>

          <div className='flex flex-col gap-5'>

            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 text-lg font-medium transition ${
                    isActive
                      ? 'text-sky-300'
                      : 'text-slate-400 hover:text-slate-100'
                  }`
                }
              >
                <Snowflake size={15} />
                {link.name}
              </NavLink>
            ))}

          </div>

        </div>
      )}

    </nav>
  )
}

export default Navbar