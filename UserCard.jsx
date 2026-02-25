import React from 'react';

export const UserCard = ({ name, role, isOnline = false, onClick }) => {
  return (
    <div className="p-4 border rounded-lg shadow-sm">
      <h3 className="text-lg font-bold">{name}</h3>
      <p className="text-gray-500">{role}</p>
      
      <button 
        onClick={onClick}
        className={`mt-2 px-4 py-2 text-white ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
      >
        {isOnline ? 'Chat Now' : 'Send Email'}
      </button>
    </div>
  );
};
