# Campus Support Ticket Portal (Frontend Starter)

This project is a clean frontend starter based on the uploaded support-ticket page. It keeps the Team and Category choices found in that page and adds ticket tracking and notifications.

## Run it
1. Keep `index.html`, `style.css`, and `app.js` in the same folder.
2. Open the folder in VS Code.
3. Run with the VS Code Live Server extension (recommended), or any static web server.
4. Submit a ticket. It is saved in this browser's `localStorage`.
5. In Recent Tickets, press **Demo: Resolve** to test the resolved notification and timeline.

## Important demo limitation
- Demo data is stored only in the current browser.
- It is not shared with another student, admin, browser, or device.
- Demo: Resolve is a testing action, not a real authority workflow.
- Browser notifications require permission and usually HTTPS or localhost.

## Backend integration plan (Node.js + Express + database)
Set `USE_MOCK_DATA = false` in `app.js` after implementing these API routes:

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/tickets` | Create a ticket and return its generated ID |
| GET | `/api/tickets/:ticketId` | Get one ticket with status history |
| GET | `/api/tickets?studentId=...` | List tickets belonging to the logged-in student |
| PATCH | `/api/tickets/:ticketId/status` | Admin updates status; backend records history |
| GET | `/api/notifications` | Get notifications for the logged-in student |
| PATCH | `/api/notifications/:id/read` | Mark a notification as read |

Suggested database tables:
- `users`: id, name, email, student_id, password_hash, role
- `support_teams`: id, name
- `ticket_categories`: id, name, team_id
- `tickets`: id, public_ticket_id, student_id, team_id, category_id, subject, description, priority, status, created_at, updated_at
- `ticket_status_history`: id, ticket_id, old_status, new_status, note, changed_by, created_at
- `notifications`: id, user_id, ticket_id, title, message, is_read, created_at

## Real-time tracking and solved notification
For a production system:
1. Save all tickets and status changes in the database.
2. Authenticate students and staff; students must only see their own tickets.
3. When staff changes a ticket to `Resolved`, the backend should create a notification for that ticket's student.
4. Deliver updates through Socket.IO (recommended for beginner-friendly Node.js real-time work) or Server-Sent Events. Polling every 10 seconds is a simpler fallback.
5. Use the browser Notification API after the student grants permission. Also keep in-app notifications so updates are visible if browser notifications are blocked.

Do not trust student ID, user ID, role, or ticket ownership sent from the browser. Derive identity from the authenticated server session/token and check authorization on every endpoint.
