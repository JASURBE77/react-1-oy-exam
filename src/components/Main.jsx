import React from 'react'

const Main = (props) => {
  return (
    <>
    <main>
        <section className='pt-[100px]'>
            <div className='max-w-[100%] w-[85%] mx-auto'>
<div className="w-[270px] h-[322px] bg-white rounded-xl   flex flex-col  relative">
  {props.aksiya && (
    <span className="absolute top-3 left-3 bg-red-500 text-white text-sm font-semibold px-2 py-1 rounded-lg">
      {props.aksiya}
    </span>
  )}
  <div className='bg-[#F5F5F5] w-[270px]'>
    <img
      src={props.rasm}
      alt={props.name}
      className=" object-contain m-auto w-[190px] h-[180px]"
    />

  <button className="mt-2 w-full bg-black text-white text-sm py-2  hover:bg-gray-800 transition">
    Add to cart
  </button>
  </div>
  <p className="mt-2  text-gray-800 font-medium">{props.name}</p>
  <div className="flex items-center gap-2">
    <p className="text-red-500 font-bold">${props.narh}</p>
      <p className="text-gray-400 line-through text-sm">
        {props.eskiNarh}
      </p>
  </div>
<div className='flex gap-2'>
  <p>{props.yulduz}</p>
{props.reting && (
  <p className='text-gray-400'>({props.reting})</p>
)}
</div>
</div>

            </div>
        </section>
    </main>
    </>
  )
}

export default Main