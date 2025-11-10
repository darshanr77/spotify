import React from 'react';
import { assets } from '../assets/assets';
import { NavLink, useNavigate } from 'react-router-dom';
import { UserButton, useUser } from '@clerk/clerk-react';

const Navbar = () => {
  const navigate = useNavigate();
  const { isSignedIn } = useUser(); // ✅ check login status

  const handleLogin = () => {
    navigate('/login'); // redirect to your login route
  };

  return (
    <>
      <div className='w-full flex justify-between items-center font-semibold'>
        {/* Left navigation arrows */}
        <div className='flex items-center gap-2'>
          <NavLink to='/'>
            <img
              src={assets.arrow_left}
              onClick={() => navigate(-1)}
              className='w-8 bg-black rounded-2xl p-2 cursor-pointer'
              alt='Back'
            />
          </NavLink>

          <img
            src={assets.arrow_right}
            onClick={() => navigate(+1)}
            className='w-8 bg-black rounded-2xl p-2 cursor-pointer'
            alt='Forward'
          />
        </div>

        {/* Right side buttons */}
        <div className='flex items-center gap-4'>
          <button className='text-black px-3 py-1 rounded-full font-semibold text-md bg-white hover:scale-105 transition duration-150'>
            Explore Premium
          </button>

          <button className='bg-black text-white px-4 py-1 rounded-full font-normal text-md hover:scale-105 transition duration-150'>
            Install App
          </button>

          {/* 👇 Conditional Login / UserButton */}
          {!isSignedIn ? (
            <button
              onClick={handleLogin}
              className='bg-green-500 hover:bg-green-400 text-black font-semibold px-4 py-1 rounded-full transition duration-150'
            >
              Login
            </button>
          ) : (
            <UserButton afterSignOutUrl='/' />
          )}
        </div>
      </div>

      {/* Filters */}
      <div className='flex flex-row gap-2 mt-3'>
        <p className='bg-white cursor-pointer rounded-2xl text-black px-3 py-[2px] font-normal'>
          All
        </p>
        <p className='bg-black cursor-pointer rounded-2xl text-white px-3 py-[2px] font-normal'>
          Music
        </p>
        <p className='bg-black cursor-pointer rounded-2xl text-white px-3 py-[2px] font-normal'>
          Podcasts
        </p>
      </div>
    </>
  );
};

export default Navbar;
