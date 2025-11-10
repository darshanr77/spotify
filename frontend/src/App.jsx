// src/App.jsx
import React, { useContext } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { PlayerContext } from './context/PlayerContext';
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react';
import { Toaster } from 'react-hot-toast';

import SideBar from './components/SideBar';
import Player from './components/Player';
import Display from './components/Display';
import Login from './pages/Login';
import SyncUser from './utils/SyncUser';

const App = () => {
  const { audioRef, track } = useContext(PlayerContext);
  const location = useLocation();

  // List of routes where the player should NOT be shown
  const hidePlayerRoutes = ['/login'];
  const shouldShowPlayer = !hidePlayerRoutes.includes(location.pathname);

  return (
    <div className='bg-black h-screen'>
      <SyncUser />

      <div className='h-[90%] flex'>
        <SideBar />
        <Display />
      </div>

      <Routes>
        <Route
          path='/'
          element={
            <>
              <SignedIn>
                
              </SignedIn>
              <SignedOut>
                <RedirectToSignIn />
              </SignedOut>
            </>
          }
        />
        <Route path='/login' element={<Login />} />
      </Routes>

      {/* ✅ Only show Player and audio when user is signed in and route is not hidden */}
      {shouldShowPlayer && (
        <SignedIn>
          <Player />
          <audio ref={audioRef} src={track.file} preload='auto'></audio>
        </SignedIn>
      )}
        <Toaster position="top-center" reverseOrder={false} />
    </div>
    
  );
};

export default App;
