import React,{useContext} from 'react';
import { PlayerContext } from '../context/PlayerContext';

const SongItem = ({ image, name, desc,id}) => {


    const {playWithId} = useContext(PlayerContext)

  return (
    <div
     className='mt-1 hover:scale-105 hover:duration-200 min-w-[80px] max-w-[130px] p-4 rounded-xl cursor-pointer hover:bg-[#282828] transition-all duration-300 group flex-shrink-0'>
      <div onClick={()=>{playWithId(id)}} className='relative mb-3'>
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

export default SongItem;