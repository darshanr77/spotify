import React,{useContext} from 'react';

import { assets } from '../assets/assets';
import { PlayerContext } from '../context/PlayerContext';

const Player = () => {

    const {seekBar,PlayStatus,seekBg,play,pause,track,time,previous,next,seekSong} = useContext(PlayerContext); 


  return (
    <div className='absolute bottom-2 w-full justify-between flex flex-row bg-black mr-2 p-4'>
      <div className='flex items-center text-white px-2'>
        <img src={track.image} className='w-12 rounded-[5%] cursor-pointer mx-2' alt="" />
        <div className='flex flex-col'>
          <p>{track.name}</p>
          <p className='font-light text-sm'>{track.desc.slice(0,12)}</p>
        </div>
      </div>

      <div className='flex flex-col items-center justify-center pl-2'>
        <div className='flex flex-row gap-x-4'>
          <img className='w-4 cursor-pointer' src={assets.shuffle_icon} alt="" />
          <img onClick={previous} className='w-4 cursor-pointer' src={assets.prev_icon} alt="" />

          {PlayStatus
          ?<img onClick={pause} className='w-4 cursor-pointer' src={assets.pause_icon} alt="" />
          :<img onClick={play} className='w-4 cursor-pointer' src={assets.play_icon} alt="" />
          }

         <img onClick={next} className='w-4 cursor-pointer' src={assets.next_icon} alt="" />
          <img className='w-4 cursor-pointer' src={assets.loop_icon} alt="" />
        </div>

        <div className='flex flex-row items-center gap-5 text-white'>
          <p className='text-sm mt-2'>{time.currentTime.minute}:{time.currentTime.second}</p>
          <div ref={seekBg}   className='w-[30vw] m-w-[500px] rounded-full h-[2px] cursor-pointer bg-gray-200 mt-3'></div>
            <hr ref={seekBar} onClick={seekSong} className='h-1 border-none w-0 bg-green-800 rounded-full' />
            <p ref={seekBg} className='text-sm mt-2 text-white'>{time.totalTime.minute}:{time.totalTime.second}</p>
        </div>               
      </div>

      <div className='flex flex-row gap-[10px] items-center px-2'>
        <img className='w-4 h-4 cursor-pointer' src={assets.play_icon} alt="" />
        <img className='w-4 h-4 cursor-pointer' src={assets.like_icon} alt="" />
        <img className='w-4 h-4 cursor-pointer' src={assets.queue_icon} alt="" />
        <img className='w-4 h-4 cursor-pointer' src={assets.speaker_icon} alt="" />
        <img className='w-4 h-4 cursor-pointer' src={assets.volume_icon} alt="" />
        <div className='w-20 bg-slate-50 rounded h-[4px] mt-1'></div>
      </div>
    </div>
  );
};

export default Player;