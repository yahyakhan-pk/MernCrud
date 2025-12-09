import React from 'react';
const Link = ({ to, children, className }) => <a href={to} className={className}>{children}</a>;

const Navbar = () => {
  return (
    <nav className='flex justify-between items-center h-20 px-4 sm:px-8 bg-white shadow-md border-b border-gray-100'>
      
      <Link to="/" className='text-2xl font-bold text-gray-800 hover:text-blue-700 transition duration-200'>
        MERN CRUD
      </Link>
      
      <ul className='absolute left-1/2 transform -translate-x-1/2 flex items-center space-x-8'>
          <li><Link to="/home" className='text-lg font-medium text-gray-700 hover:text-blue-600 transition duration-150'>Home</Link></li>
          <li><Link to="/about" className='text-lg font-medium text-gray-700 hover:text-blue-600 transition duration-150'>About</Link></li>
          <li><Link to="/contact" className='text-lg font-medium text-gray-700 hover:text-blue-600 transition duration-150'>Contact</Link></li>
      </ul>
      
      <div className='w-auto invisible'> 
        <Link to="/" className='text-2xl font-bold text-gray-800'>Logo</Link>
      </div>
      
    </nav>
  );
};

export default Navbar;