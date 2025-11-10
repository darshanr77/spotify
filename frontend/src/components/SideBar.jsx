import React, { useState } from 'react';
import { assets } from '../assets/assets';
import { NavLink } from 'react-router-dom';
import toast from 'react-hot-toast';

const SideBar = () => {
  const [showModal, setShowModal] = useState(false);
  const [playlist, setPlaylist] = useState({
    name: '',
    description: '',
    image: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPlaylist((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('New Playlist:', playlist);
    setShowModal(false);
    setPlaylist({ name: '', description: '', image: '' });
    toast.success('Playlist created!');
  };

  return (
    <div className='w-[24%] h-full p-2 flex-col gap-2 text-white hidden lg:flex'>
      {/* Top Menu */}
      <div className='bg-[#121212] h-[17%] rounded flex-col justify-around'>
        <div className='flex items-center gap-3 pl-8 pt-3 cursor-pointer'>
          <NavLink to='/'>
            <img src={assets.home_icon} alt="Home Icon" className='w-6' />
          </NavLink>
          <NavLink
            to='/'
            onClick={() => toast.success('You are in Home Page')}
          >
            <p className='font-normal'>Home</p>
          </NavLink>
        </div>

        <div
          onClick={() => toast.error('Limited songs')}
          className='flex items-center gap-3 pl-8 pt-4 cursor-pointer'
        >
          <img src={assets.search_icon} alt="Search Icon" className='w-6' />
          <p className='font-normal'>Search</p>
        </div>
      </div>

      {/* Library Section */}
      <div className='h-[79%] bg-[#121212] flex flex-col rounded'>
        <div className='flex flex-col items-center pt-4'>
          <div className='flex items-center justify-between cursor-pointer'>
            <div className='flex items-center gap-2'>
              <img src={assets.stack_icon} className='w-5 h-5' alt="Library Icon" />
              <p className='font-normal pr-10 mr-3'>Your Library</p>
            </div>
            <div className='flex items-center gap-3 pl-5'>
              <img src={assets.arrow_right} className='w-4 h-4' alt="Arrow Icon" />
              <img src={assets.plus_icon} className='w-4 h-4' alt="Plus Icon" />
            </div>
          </div>

          {/* Create Playlist Card */}
          <div className='flex flex-col w-full font-sans rounded-md my-5 text-white items-start justify-center p-3 bg-[#242424]'>
            <h1 className='font-normal my-1'>Create your first playlist</h1>
            <p className='font-light text-[13px]'>It's easy, we’ll guide you</p>
            <button
              onClick={() => setShowModal(true)}
              className='bg-black text-[#fffffff6] border-black border-2 hover:border-white font-normal text-[14px] px-3 py-1 mt-4 mb-1 rounded-[16px] hover:scale-[1.05] duration-500'
            >
              Create Playlist
            </button>
          </div>

          {/* Podcasts Card */}
          <div className='flex flex-col w-full font-sans rounded-md text-white items-start justify-center p-3 bg-[#242424]'>
            <h1 className='font-normal my-1'>Let's find some podcasts</h1>
            <p className='font-light text-[13px]'>We'll keep you updated</p>
            <button className='bg-black text-[#fffffff6] border-black border-2 hover:border-white font-normal text-[14px] px-3 py-1 mt-4 mb-1 rounded-[16px] hover:scale-[1.05] duration-500'>
              Browse Podcasts
            </button>
          </div>
        </div>
      </div>

      {/* 🎨 Modal Popup */}
      {showModal && (
        <div className='fixed inset-0 flex justify-center items-center bg-black bg-opacity-70 backdrop-blur-sm z-50 transition-all duration-300'>
          <div className='bg-[#181818] w-[90%] sm:w-[400px] p-6 rounded-2xl shadow-lg border border-gray-700 animate-fadeIn'>
            <h2 className='text-2xl font-bold mb-4 text-center text-green-400'>Create New Playlist</h2>
            <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
              <div>
                <label className='block text-sm text-gray-400 mb-1'>Playlist Name</label>
                <input
                  type='text'
                  name='name'
                  value={playlist.name}
                  onChange={handleChange}
                  placeholder='Enter playlist name'
                  required
                  className='w-full p-2 rounded bg-[#242424] text-white outline-none focus:ring-2 focus:ring-green-400'
                />
              </div>

              <div>
                <label className='block text-sm text-gray-400 mb-1'>Description</label>
                <textarea
                  name='description'
                  value={playlist.description}
                  onChange={handleChange}
                  placeholder='Add a short description'
                  rows='3'
                  className='w-full p-2 rounded bg-[#242424] text-white outline-none focus:ring-2 focus:ring-green-400'
                />
              </div>

              <div>
                <label className='block text-sm text-gray-400 mb-1'>Cover Image URL</label>
                <input
                  type='text'
                  name='image'
                  value={playlist.image}
                  onChange={handleChange}
                  placeholder='Paste image link here'
                  className='w-full p-2 rounded bg-[#242424] text-white outline-none focus:ring-2 focus:ring-green-400'
                />
              </div>

              <div className='flex justify-end gap-3 mt-4'>
                <button
                  type='button'
                  onClick={() => setShowModal(false)}
                  className='px-4 py-2 rounded-2xl bg-gray-600 hover:bg-gray-500 text-white transition-all duration-300'
                >
                  Cancel
                </button>
                <button
                  type='submit'
                  className='px-4 py-2 rounded-2xl bg-green-500 hover:bg-green-400 text-black font-semibold transition-all duration-300'
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SideBar;
