import React from 'react';
import Navbar from './Navbar';
import { albumsData, songsData } from '../assets/assets';
import AlbumItem from './AlbumItem';
import SongItem from './SongItem';

const DisplayHome = () => {
  return (
    <>
      <Navbar />
      <div className="px-6 py-4 text-white">
        {/* Albums Section */}
        <h2 className="text-2xl font-bold mb-2">Albums</h2>
        <div className="relative mb-8">
          <div className="flex overflow-x-auto pb-4 hide-scrollbar">
            {albumsData.map((item, index) => (
              <AlbumItem 
                key={item.id || index} 
                name={item.name} 
                desc={item.desc} 
                id={item.id} 
                image={item.image}
              />
            ))}
          </div>
        </div>

        {/* Songs Section */}
        <h2 className="text-2xl font-bold mb-2">Songs</h2>
        <div className="relative">
          <div className="flex overflow-x-auto pb-4 hide-scrollbar">
            {songsData.map((item, index) => (
              <SongItem
                key={item.id || index}
                name={item.name}
                desc={item.desc}
                id={item.id}
                image={item.image}  // Fixed typo from 'iamge' to 'image'
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default DisplayHome;