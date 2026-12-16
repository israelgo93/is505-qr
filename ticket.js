export function checkInTicket(tickets, code, eventId) {
  const ticket = tickets.find(item => item.code.toUpperCase() === code.trim().toUpperCase())
  if (!ticket || ticket.eventId !== eventId) return {error: 'not-found'}
  if (ticket.checkedIn) return {error: 'already-used'}
  return {ticket}
}
