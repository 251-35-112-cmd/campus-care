const express = require("express");
const router = express.Router();

const {
    createTicket,
    getAllTickets,
    trackTicket,
    updateTicketStatus,
    getTicketHistory,
    getTicketAnalytics
} = require("../controllers/ticketController");

const protectAdmin = require("../middleware/authMiddleware");

// Student: Create Ticket
router.post("/", createTicket);

// Admin: Get All Tickets
router.get("/", protectAdmin, getAllTickets);

// Admin: Analytics
router.get("/analytics", protectAdmin, getTicketAnalytics);

// Student: Track Ticket
router.get("/track/:ticketNumber", trackTicket);

// Student: Ticket History
router.get("/history/:ticketNumber", getTicketHistory);

// Admin: Update Ticket Status
router.put(
    "/:id/status",
    protectAdmin,
    updateTicketStatus
);

module.exports = router;