import React from 'react';
import { useNavigate } from 'react-router-dom';

const AlbumItem = ({ image, name, desc,id}) => {

    const navigate = useNavigate()

  return (
    <div onClick={()=>navigate(`/album/${id}`)} 
     className='min-w-[120px] max-w-[170px] p-4 rounded-lg cursor-pointer hover:bg-[#282828] transition-all duration-300 group flex-shrink-0'>
      <div className='relative mb-3'>
        <img 
          className='w-full aspect-square object-cover rounded-md group-hover:brightness-75 transition-all' 
          src={image} 
          alt={name} 
        />
      </div>
      <p className='font-bold text-white truncate'>{name}</p>
      <p className='text-gray-400 text-sm mt-1 truncate'>{desc}</p>
    </div>
  );
};

export default AlbumItem;