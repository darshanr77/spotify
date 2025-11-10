import React from 'react'
import Navbar from './Navbar'
import { useParams } from 'react-router-dom'
import { albumsData, songsData, assets } from '../assets/assets'

const DisplayAlbum = () => {
  const { id } = useParams(); // ✅ useParams must be declared first
  const albumData = albumsData[id];
  const songData = songsData[id]; // ✅ moved after id is defined

  if (!albumData) {
    return <div>Album not found</div>;
  }

  if (!songData) {
    return <div>Song not found</div>;
  }

  return (
    <>
      <Navbar />

      {/* Album Section */}
      <div className="mt-10 flex gap-4 flex-col md:flex-row md:items-end">
        <img className="w-48 rounded" src={albumData.image} alt={albumData.name} />
        <div className="flex flex-col">
          <p className="text-sm uppercase tracking-wider">Playlist</p>
          <h2 className="text-5xl font-bold mb-4 md:text-7xl">{albumData.name}</h2>
          <p className="text-gray-400">{albumData.desc}</p>
          <p className="mt-1 flex items-center gap-1">
            <img className="inline-block w-5" src={assets.spotify_logo} alt="Spotify" />
            <span className="font-bold">Spotify</span>
            <span className="p-1">• 1,23,34,675 likes</span>
            <span className="p-1">• 50 songs</span>
            <span className="p-1">about 2hr 30 min</span>
          </p>
        </div>
      </div>

      {/* Song Section */}
      <div className="mt-10 flex gap-4 flex-col md:flex-row md:items-end">
        <img className="w-48 rounded" src={songData.image} alt={songData.name} />
        <div className="flex flex-col">
          <h2 className="text-5xl font-bold mb-4 md:text-5xl">{songData.name}</h2>
          <p className="text-gray-400">{songData.desc}</p>
          <p className="mt-1 flex items-center gap-1">
            <img className="inline-block w-5" src={assets.spotify_logo} alt="Spotify" />
            <span className="font-bold">Spotify</span>
            <span className="p-1">• 1,23,34,675 likes</span>
            <span className="p-1">• 50 songs</span>
            <span className="p-1">about 2hr 30 min</span>
          </p>
        </div>
      </div>

      {/* Song List */}
      <div className="flex flex-col bg-black mt-6 rounded">
        {/* Header */}
        <div className="flex flex-row justify-between items-center mx-2 mt-4 border-b pb-3 border-yellow-200">
          <h1 className="text-gray-400 ml-4"># Title</h1>
          <h1 className="text-slate-400">Album</h1>
          <h1 className="text-slate-400">Date Added</h1>
          <img src={assets.clock_icon} className="w-4 h-3" alt="" />
        </div>

        {/* Songs */}
        <div className="items-left text-white flex flex-col m-4">
          {songsData.map((item, index) => (
            <div key={index} className="justify-between">
              <div className="grid grid-cols-3 sm:grid-cols-4 rounded-sm cursor-pointer hover:bg-[#121212] gap-2 p-2 items-center">
                <p className="text-white">
                  <b className="mr-4 text-[#a7a7a7]">{index + 1}</b>
                  <img className="inline w-10 mr-5" src={item.image} alt={item.name} />
                  {item.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default DisplayAlbum
