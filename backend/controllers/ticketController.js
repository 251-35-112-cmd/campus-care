const Ticket = require("../models/Ticket");

// 1. Create New Ticket
const createTicket = async (req, res) => {
    try {
        const {
            studentName,
            studentId,
            email,
            phone,
            department,
            category,
            description,
            priority
        } = req.body;

        if (
            !studentName ||
            !studentId ||
            !email ||
            !department ||
            !category ||
            !description
        ) {
            return res.status(400).json({
                success: false,
                message: "All required fields must be filled"
            });
        }

        const ticketNumber = "TKT-" + Date.now();

        const ticket = await Ticket.create({
            ticketNumber,
            studentName,
            studentId,
            email,
            phone: phone || "",
            department,
            category,
            description,
            priority: priority || "Medium",
            status: "Pending",
            statusHistory: [
                {
                    status: "Pending",
                    changedBy: "System"
                }
            ]
        });

        res.status(201).json({
            success: true,
            message: "Ticket submitted successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 2. Get All Tickets (Admin Only)
const getAllTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            tickets
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 3. Track Ticket
const trackTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findOne({
            ticketNumber: req.params.ticketNumber
        });

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        // Student tracking response: no personal information
        res.status(200).json({
            success: true,
            ticket: {
                ticketNumber: ticket.ticketNumber,
                category: ticket.category,
                description: ticket.description,
                status: ticket.status,
                priority: ticket.priority,
                createdAt: ticket.createdAt,
                updatedAt: ticket.updatedAt,
                statusHistory: ticket.statusHistory
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 4. Update Ticket Status (Admin Only)
const updateTicketStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "In Progress",
            "Resolved"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket status"
            });
        }

        const ticket = await Ticket.findById(req.params.id);

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        let statusChanged = false;

        if (ticket.status !== status) {
            ticket.status = status;

            ticket.statusHistory.push({
                status,
                changedBy: req.admin.email,
                changedAt: new Date()
            });

            await ticket.save();
            statusChanged = true;
        }

        // Socket.IO live update
        if (statusChanged) {
            const io = req.app.get("io");

            if (io) {
                io.emit("ticketStatusUpdated", {
                    ticketNumber: ticket.ticketNumber,
                    status: ticket.status,
                    statusHistory: ticket.statusHistory
                });
            }
        }

        res.status(200).json({
            success: true,
            message: "Ticket status updated successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 5. Get Ticket Status History
const getTicketHistory = async (req, res) => {
    try {
        const ticket = await Ticket.findOne({
            ticketNumber: req.params.ticketNumber
        });

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        res.status(200).json({
            success: true,
            ticketNumber: ticket.ticketNumber,
            currentStatus: ticket.status,
            history: ticket.statusHistory || []
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 6. Admin Analytics Dashboard
const getTicketAnalytics = async (req, res) => {
    try {
        const totalTickets = await Ticket.countDocuments();

        const pendingTickets = await Ticket.countDocuments({
            status: "Pending"
        });

        const inProgressTickets = await Ticket.countDocuments({
            status: "In Progress"
        });

        const resolvedTickets = await Ticket.countDocuments({
            status: "Resolved"
        });

        const departmentStats = await Ticket.aggregate([
            {
                $group: {
                    _id: "$department",
                    total: { $sum: 1 }
                }
            },
            {
                $sort: {
                    total: -1
                }
            }
        ]);

        res.status(200).json({
            success: true,
            analytics: {
                totalTickets,
                pendingTickets,
                inProgressTickets,
                resolvedTickets,
                departmentStats
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createTicket,
    getAllTickets,
    trackTicket,
    updateTicketStatus,
    getTicketHistory,
    getTicketAnalytics
};