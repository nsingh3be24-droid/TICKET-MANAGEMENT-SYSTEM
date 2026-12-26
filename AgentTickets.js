import React from 'react';
import TicketList from './TicketList';

// The backend already scopes /api/tickets to "assigned to me" when the
// logged-in user's role is 'agent', so we can reuse the same TicketList page.
const AgentTickets = () => <TicketList title="Tickets Assigned to Me" />;

export default AgentTickets;
