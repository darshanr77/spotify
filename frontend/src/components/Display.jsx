import React, { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import DisplayHome from './DisplayHome';
import DisplayAlbum from './DisplayAlbum';
import DisplaySong from './DisplaySong';
import { albumsData } from '../assets/assets';

const Display = () => {

      const displayRef = useRef();
      const location = useLocation();
      const isAlbum = location.pathname.includes("album");
      const albumId = isAlbum ? location.pathname.slice(-1) : "" ;
      const bgColor = albumsData[Number(albumId)]?.bgColor;

      useEffect(() => {
        if(isAlbum && bgColor) {
          displayRef.current.style.background = `linear-gradient(${bgColor},#121212)`
        }
        else{
          displayRef.current.style.background = `#121212`
        }
      })
  

  return (
    <div ref={displayRef} className='bg-[#121212] m-2 px-6 pt-4 text-white overflow-auto lg:w-[83%] lg:ml-0'>
      <Routes>
        <Route path='/' element={<DisplayHome />} />
        <Route path='/album/:id' element={<DisplayAlbum />} />
        <Route path='/songs/:id' element={<DisplaySong />} />
      </Routes>
    </div>
  );
};

export default Display;
