import React from 'react'

export default function Banner({ inProgressCount, resolvedCount }) {
  return (
    <div className="max-w-1200px px-6 py-8 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="rounded-lg p-8 bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow">
        <div className="text-center">
          <div className="text-sm opacity-90">In-Progress</div>
          <div className="text-6xl font-bold mt-6">{inProgressCount}</div>
        </div>
      </div>
      <div className="rounded-lg p-8 bg-gradient-to-r from-green-400 to-emerald-500 text-white shadow">
        <div className="text-center">
          <div className="text-sm opacity-90">Resolved</div>
          <div className="text-6xl font-bold mt-6">{resolvedCount}</div>
        </div>
      </div>
    </div>
  )
}