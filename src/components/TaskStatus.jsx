import React from 'react'

export default function TaskStatus({ tasks, onComplete }) {
  return (
    <aside className="p-4 bg-transparent">
      <div className="bg-white rounded-lg p-4 shadow">
        <h4 className="font-semibold mb-3">Task Status</h4>
        {tasks.length === 0 && <p className="text-sm text-gray-500">Select a ticket to add to Task Status</p>}
        <div className="space-y-3 mt-2">
          {tasks.map(t => (
            <div key={t.id} className="bg-gray-50 p-3 rounded flex justify-between items-center">
              <div className="text-sm">{t.title}</div>
              <button
                onClick={(e) => { e.stopPropagation(); onComplete(t); }}
                className="bg-green-600 text-white px-3 py-1 rounded text-sm"
              >
                Complete
              </button>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}