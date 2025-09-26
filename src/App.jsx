import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Banner from './components/Banner'
import TicketCard from './components/TicketCard'
import TaskStatus from './components/TaskStatus'
import Footer from './components/Footer'
import ticketsData from './data/tickets.json'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

export default function App() {
  const [tickets, setTickets] = useState([])
  const [tasks, setTasks] = useState([])
  const [resolved, setResolved] = useState([])

  useEffect(() => {
    // load initial tickets
    setTickets(ticketsData)
  }, [])

  const addToTask = (ticket) => {
    if (tasks.find(t => t.id === ticket.id)) {
      toast.info('Ticket already added to Task Status')
      return
    }
    setTasks(prev => [...prev, ticket])
    toast.success(`Added "${ticket.title}" to Task Status`)
  }

  const completeTask = (ticket) => {
    // remove from tasks
    setTasks(prev => prev.filter(t => t.id !== ticket.id))
    // add to resolved
    setResolved(prev => [...prev, ticket])
    // remove from tickets list (as per requirements)
    setTickets(prev => prev.filter(t => t.id !== ticket.id))
    toast.success(`"${ticket.title}" marked as Resolved`)
  }

  const inProgressCount = tasks.length
  const resolvedCount = resolved.length

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Banner inProgressCount={inProgressCount} resolvedCount={resolvedCount} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2">
            <h2 className="text-lg font-semibold mb-4">Customer Tickets</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tickets.map(ticket => (
                <TicketCard key={ticket.id} ticket={ticket} onAdd={addToTask} />
              ))}
            </div>
          </section>

          <aside className="lg:col-span-1">
            <TaskStatus tasks={tasks} onComplete={completeTask} />
            <div className="mt-6 bg-white rounded-lg p-4 shadow">
              <h4 className="font-semibold mb-2">Resolved Task</h4>
              {resolved.length === 0 ? (
                <div className="text-sm text-gray-500">No resolved tasks yet.</div>
              ) : (
                <ul className="space-y-2">
                  {resolved.map(r => (
                    <li key={r.id} className="bg-indigo-50 text-indigo-800 text-sm p-2 rounded">{r.title}</li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </main>

      <Footer />
      <ToastContainer position="top-right" />
    </div>
  )
}