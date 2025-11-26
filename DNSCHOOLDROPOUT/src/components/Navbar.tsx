import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">DNSCHOOLDROPOUT</h1>
        <div className="space-x-4">
          <a href="#" className="hover:underline">Dashboard</a>
          <a href="#" className="hover:underline">Students</a>
          <a href="#" className="hover:underline">Reports</a>
          <a href="#" className="hover:underline">Settings</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
