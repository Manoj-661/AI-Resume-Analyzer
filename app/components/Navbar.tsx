import React from 'react'
import { Link } from 'react-router'


const Navbar = () => {
  return (
    <nav className="navbar">
        <Link to="/" className="flex items-center gap-3">
        <span className="w-8 h-8 border border-ink-900 rounded-none flex items-center justify-center font-mono text-xs font-semibold">
          AR
        </span>
        <p className="text-xl font-display italic font-medium text-ink-900">
          Resume Ledger
        </p>
      </Link>
      <Link to="/upload" className="primary-button w-fit">
        + New Entry
      </Link>
    </nav>
  )
}

export default Navbar
