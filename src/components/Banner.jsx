import React from 'react'
import vector1 from "../Assets/Images/vector1.png"
import vector2 from "../Assets/Images/vector2.png"
export default function Banner({ inProgressCount, resolvedCount }) {
  return (
    <div className="w-11/12 md:w-10/12 mx-auto flex flex-col md:flex-row gap-6 px-6 py-12">
        <div className="flex justify-between hover:cursor-pointer items-center bg-gradient-to-r from-[#632EE3] to-[#9F62F2] flex-1 rounded-xl">
          <div>
            <img src={vector1} alt="" />
          </div>
          <div className="text-center  text-white">
            <p className="text-[16px] md:text-[18px] font-semibold">
              In-Progress
            </p>
            <p className="text-[16px] md:text-[60px] font-bold">
              {inProgressCount}
            </p>
          </div>
          <div>
            <img src={vector2} alt="" />
          </div>
        </div>
        <div className="flex justify-between hover:cursor-pointer items-center bg-gradient-to-r from-[#54CF68] to-[#00827A] flex-1 rounded-xl">
          <div>
            <img src={vector1} alt="" />
          </div>
          <div className="text-center  text-white">
            <p className="text-[16px] md:text-[18px] font-semibold">Resolved</p>
            <p className="text-[16px] md:text-[60px] font-bold">
              {resolvedCount}
            </p>
          </div>
          <div>
            <img src={vector2} alt="" />
          </div>
        </div>
      </div>
  )
}