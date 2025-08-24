import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full h-16 bg-blue-400 text-white flex items-center justify-around'>
        <Link href="/">Home page</Link>
        <Link href="/about">About page</Link>        
        <Link href="/contact">Contact page</Link>
    </div>
  )
}

export default Navbar
