import React, { useState } from 'react'
import posik from '../assets/poisk.png'
import like from '../assets/like.png'
import korzina from '../assets/korzina.png'
import user from '../assets/user.png'

const Header = (props) => {
  return (
    <>
    <header className='py-5  pt-20 border-b-1 border-gray-300'>
        <div className='max-w-[100%] w-[85%] mx-auto'>
            <nav className='flex items-center justify-between'>
                <h1 className='text-black font-bold text-2xl'>Exclusive</h1>
                <ul className='flex gap-[48px] items-center'>
                    <li><a className='font-normal text-[16px]' href="">Home</a></li>
                    <li><a className='font-normal text-[16px]' href="">Contact</a></li>
                    <li><a className='font-normal text-[16px]' href="">About</a></li>
                    <li><a className='font-normal text-[16px]' href="">Sign Up</a></li>
                </ul>
                <div className='flex items-center gap-[30px]'>
        <div className='flex items-center'>

                        <input className='border-none outline-none w-[273px] h-[38px] bg-[#F5F5F5] rounded-xs pl-4' placeholder='What are you looking for?' type="text" />
                    <img className='relative -ml-10' src={posik} alt="" />
        </div>      
                    <img src={like} alt="" />
                    <img src={korzina} alt="" />
                    <img src={user} alt="" />
                </div>
            </nav>
        </div>
    </header>
    <div className='max-w-[100%] w-[85%] mx-auto'>
             <div className='flex justify-between mt-[95px] items-center'>
                    <h2 className='text-xl font-normal'>Products</h2>
                    <button className='w-[223px] py-[16px] border-1 border-gray-300 rounded-xs text-[16px] font-medium'>Move All To Bag</button>
                </div>
    </div>
    </>
  )
}

export default Header