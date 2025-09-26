import React from 'react'

export default function TicketCard({ ticket, onAdd }) {
  return (
    <div
      onClick={() => onAdd(ticket)}
      className="cursor-pointer bg-white rounded-lg shadow p-4 hover:shadow-lg transition"
    >
      <div className="flex justify-between items-start">
        <h3 className="text-sm font-semibold">{ticket.title}</h3>
        <div className={`text-xs px-2 py-1 rounded-full ${ticket.status === 'In-Progress' ? 'bg-yellow-100 text-yellow-800' : ticket.status === 'Open' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
          {ticket.status}
        </div>
      </div>

      <p className="text-xs text-gray-600 mt-2 line-clamp-3">{ticket.description}</p>

      <div className="flex justify-between items-center mt-4 text-xs text-gray-500">
        <span>#{ticket.id}</span>
        <span className={ticket.priority === 'High' ? 'text-red-500' : ticket.priority === 'Medium' ? 'text-yellow-600' : 'text-green-600'}>
          {ticket.priority} Priority
        </span>
        <span>{ticket.customer}</span>
      </div>
    </div>
  )
}