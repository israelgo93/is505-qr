import {test} from 'node:test'
import assert from 'node:assert/strict'
import {checkInTicket} from './ticket.js'

const ticket = {id: 't1', eventId: 'e1', code: 'PASE-1234', checkedIn: false}

test('Un código QR admite un solo ingreso', () => {
  const first = checkInTicket([ticket], 'pase-1234', 'e1')
  assert.equal(first.ticket, ticket)

  const redeemed = {...first.ticket, checkedIn: true}
  assert.deepEqual(checkInTicket([redeemed], 'PASE-1234', 'e1'), {error: 'already-used'})
})

test('Un código de otro evento no registra el ingreso', () => {
  assert.deepEqual(checkInTicket([ticket], 'PASE-1234', 'e2'), {error: 'not-found'})
})
