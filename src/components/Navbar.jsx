import React from 'react';
import { Cloud } from 'lucide-react';

const Navbar = () => {
  return (
    <div className="w-full max-w-2xl p-6 mb-6 bg-cyan-400 rounded-2xl flex justify-center items-center shadow-lg">
      <Cloud className="mr-2" />
      <h1 className="text-2xl font-bold text-white">Weather INFO</h1>
    </div>
  );
};

export default Navbar;