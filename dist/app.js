
// Campus Support Portal - Node.js + MongoDB Backend

const USE_MOCK_DATA = false;
const API_BASE_URL = "https://campus-care-backend-295t.onrender.com/api";
const STORAGE_KEY = "campus_support_tickets_v1";
const NOTIFICATION_KEY = "campus_support_notifications_v1";

// ===============================
// ALL SUPPORT TEAMS DATA
// ===============================

const TEAMS = [
{"value":"6","label":"IT Section"},
{"value":"11","label":"Career Development Center (CDC)"},
{"value":"14","label":"Office of the Registrar"},
{"value":"16","label":"Office of the Students' Affairs (OSA)"},
{"value":"20","label":"Department of Multimedia & Creative Technology (MCT)"},
{"value":"23","label":"Admission & Counselling Team"},
{"value":"25","label":"Finance & Accounts (F&A) Team"},
{"value":"26","label":"BLC Support Team"},
{"value":"27","label":"Department of Software Engineering (SWE)"},
{"value":"29","label":"One Student One Laptop team"},
{"value":"31","label":"Department of Journalism, Media and Communication (JMC)"},
{"value":"32","label":"Department of English"},
{"value":"33","label":"Department of Computer Science and Engineering (CSE)"},
{"value":"39","label":"Exam Section"},
{"value":"43","label":"Library Section"},
{"value":"51","label":"Department of Business Administration (BA)"},
{"value":"64","label":"Department of General Educational Development (GED)"},
{"value":"70","label":"Department of Real Estate (RE)"},
{"value":"84","label":"Department of Computing and Information System (CIS)"},
{"value":"92","label":"YKSG 01 - Male Hall Management Team"},
{"value":"101","label":"Transport Management Team"},
{"value":"116","label":"Safety & Security Team"},
{"value":"118","label":"Department of Business Studies (BS)"},
{"value":"119","label":"Department of Tourism & Hospitality Management (THM)"},
{"value":"120","label":"Department of Innovation & Entrepreneurship (IE)"},
{"value":"121","label":"Department of Information & Communication Engineering (ICE / ETE )"},
{"value":"122","label":"Department of Textile Engineering (TE)"},
{"value":"124","label":"Department of Electrical & Electronic Engineering (EEE)"},
{"value":"125","label":"Department of Architecture"},
{"value":"126","label":"Department of Civil Engineering (CE)"},
{"value":"127","label":"Department of Environmental Science and Disaster Management (ESDM)"},
{"value":"128","label":"Department of Information Technology & Management (ITM)"},
{"value":"129","label":"Department of Pharmacy"},
{"value":"130","label":"Department of Nutrition & Food Engineering (NFE)"},
{"value":"131","label":"Department of Public Health (PH)"},
{"value":"132","label":"Department of Law"},
{"value":"133","label":"Department of Development Studies (DS)"},
{"value":"135","label":"Software Section - DIU"},
{"value":"136","label":"Web Section"},
{"value":"138","label":"RASG 01 - Female Hall Management Team"},
{"value":"139","label":"YKSG 02 - Male Hall Management Team"},
{"value":"140","label":"Commercial Support Team"},
{"value":"142","label":"Admission.AC (Team Innovators)"},
{"value":"143","label":"Knowledge Vale (Team Innovators)"},
{"value":"144","label":"DIPTI Projects (Team Innovators)"},
{"value":"145","label":"TIger New Energy (Team Innovators)"},
{"value":"146","label":"BCDC Hospital (Team Innovators)"},
{"value":"147","label":"ECG HRM (Team Innovators)"},
{"value":"148","label":"Newtec Manufacturing (Team Innovators)"},
{"value":"149","label":"Green Garden (Team Innovators)"},
{"value":"150","label":"KGC Projects (Team Innovators)"},
{"value":"151","label":"YKSG 03 - Male Hall Management Team"},
{"value":"153","label":"RASG 02 - Female Hall Management Team"},
{"value":"160","label":"Human Resources Department (HRD)"},
{"value":"164","label":"hroffice5@daffodilvarsity.edu.bd"},
{"value":"165","label":"hroffice7@daffodilvarsity.edu.bd"},
{"value":"166","label":"Scholarship & Waiver"},
{"value":"167","label":"hroffice4@daffodilvarsity.edu.bd"},
{"value":"168","label":"hroffice4@daffodilvarsity.edu.bd"},
{"value":"169","label":"payroll@daffodilvarsity.edu.bd"},
{"value":"170","label":"payroll@daffodilvarsity.edu.bd"},
{"value":"171","label":"hroffice2@daffodilvarsity.edu.bd"},
{"value":"172","label":"accountssupport@daffodilvarsity.edu.bd"},
{"value":"173","label":"hroffice10@daffodilvarsity.edu.bd (0)"},
{"value":"174","label":"hroffice10@daffodilvarsity.edu.bd"},
{"value":"175","label":"srabonti@daffodilvarsity.edu.bd"}
];

// ===============================
// ALL CATEGORIES DATA
// ===============================

const CATEGORIES = [
{"value":"17","label":"System Support"},
{"value":"19","label":"Career Counselling"},
{"value":"23","label":"Registrar Office Support"},
{"value":"24","label":"Email Issues"},
{"value":"25","label":"Student Support & Collaboration"},
{"value":"35","label":"Psychological Support"},
{"value":"36","label":"Admission Clearance (Transcript / Certificate)"},
{"value":"38","label":"Student F&A relevant Information"},
{"value":"39","label":"Payment Support"},
{"value":"40","label":"BLC Faculty Support"},
{"value":"43","label":"Laptop Distribution Criterias"},
{"value":"44","label":"New Admission Query"},
{"value":"58","label":"Academic Result"},
{"value":"59","label":"Library Clearence"},
{"value":"84","label":"GED Support"},
{"value":"93","label":"Fee Adjustement"},
{"value":"103","label":"Due Issues"},
{"value":"113","label":"Video Resume Guidelines"},
{"value":"114","label":"Job / Internship"},
{"value":"139","label":"Water Issues"},
{"value":"142","label":"Logistics Support"},
{"value":"146","label":"Hall Support"},
{"value":"149","label":"Ragging / Harassment / Bullying"},
{"value":"152","label":"Drug Issues"},
{"value":"153","label":"Internet/Wifi"},
{"value":"154","label":"Roommate Behaviour"},
{"value":"155","label":"Mosquito Issues"},
{"value":"156","label":"Safety & Security"},
{"value":"157","label":"General Maintenance"},
{"value":"158","label":"Hygiene & Cleaning"},
{"value":"159","label":"Food Quality"},
{"value":"160","label":"Washroom/Toilet"},
{"value":"161","label":"Electric Issues"},
{"value":"163","label":"Others"},
{"value":"166","label":"Support"},
{"value":"169","label":"Complain / Observation / Feedback / Suggestion"},
{"value":"170","label":"Idea / Plan"},
{"value":"171","label":"Lost & Found"},
{"value":"173","label":"Password Reset"},
{"value":"174","label":"Laptop Distribution Date"},
{"value":"176","label":"BLC Student Support"},
{"value":"177","label":"Course Registration"},
{"value":"178","label":"Late Registration"},
{"value":"179","label":"Department Change"},
{"value":"180","label":"Semester Drop"},
{"value":"181","label":"Course Add / Drop"},
{"value":"182","label":"Class Schedule / Routine"},
{"value":"183","label":"Registration Clearance"},
{"value":"184","label":"Exam Clearance"},
{"value":"185","label":"F&A Clearance"},
{"value":"186","label":"Teaching Evaluation"},
{"value":"187","label":"Mentoring Support"},
{"value":"188","label":"Defense"},
{"value":"189","label":"Insurance"},
{"value":"190","label":"Application / Recommendation / Testimonial / Character Certificate"},
{"value":"191","label":"Foundation Day"},
{"value":"192","label":"Convocation Day"},
{"value":"193","label":"Student ID Card"},
{"value":"194","label":"Alumni ID Card"},
{"value":"195","label":"System Error"},
{"value":"196","label":"User Access"},
{"value":"197","label":"Scholarship & Waiver"},
{"value":"198","label":"Orientation Day"},
{"value":"199","label":"Parents Day"},
{"value":"200","label":"Wesite Error"},
{"value":"201","label":"Website Data Update"},
{"value":"202","label":"Test Support Categories"},
{"value":"203","label":"Vehicle Maintenance"},
{"value":"204","label":"Bus Requisition"},
{"value":"205","label":"Odoo Support Team"},
{"value":"206","label":"Transport Card Issues"},
{"value":"207","label":"DSL Software Support(Team Inovators)"},
{"value":"210","label":"Report"},
{"value":"211","label":"Employment Service Extension"},
{"value":"212","label":"Recruitment (Faculty)"},
{"value":"213","label":"Recruitment (Admin)"},
{"value":"214","label":"Recruitment (Below Officer)"},
{"value":"215","label":"Attendance"},
{"value":"216","label":"Leaves"},
{"value":"217","label":"Experience or Release Letter"},
{"value":"218","label":"Employee Overtime"},
{"value":"219","label":"Salary"},
{"value":"220","label":"Honorarium or Allowance"},
{"value":"221","label":"HRIS"},
{"value":"222","label":"Increment"},
{"value":"223","label":"Promotion"},
{"value":"224","label":"PMS"},
{"value":"225","label":"Employee Clearance"},
{"value":"227","label":"Exit Service Benefits"},
{"value":"228","label":"SSO Portal"},
{"value":"229","label":"ESS Portal"},
{"value":"230","label":"Employee Application Portal"},
{"value":"231","label":"Smart Edu (Odoo) Portal"},
{"value":"232","label":"Financial Accounting Portal"},
{"value":"233","label":"Bill Budget Portal"},
{"value":"234","label":"BriteSoft ERP Portal"},
{"value":"235","label":"Admission Portal"},
{"value":"236","label":"Student Portal"},
{"value":"237","label":"Department Portal"},
{"value":"238","label":"Teacher Portal"},
{"value":"239","label":"Mentoring Portal"},
{"value":"240","label":"Scholarship & Waiver Portal"},
{"value":"241","label":"Student Payment Collection Portal"},
{"value":"242","label":"Class Routine Portal"},
{"value":"243","label":"Course Load Dashboard Portal"},
{"value":"244","label":"Exam Portal"},
{"value":"245","label":"Grade Sheet Approval Portal"},
{"value":"246","label":"Project Thesis Portal"},
{"value":"247","label":"Convocation & Certification Portal"},
{"value":"248","label":"HRIS Portal"},
{"value":"249","label":"Letters"},
{"value":"250","label":"NOC & Certificates"},
{"value":"251","label":"Financial Matters"},
{"value":"252","label":"Permissions"},
{"value":"253","label":"HRIS Requirements"}
];

// ===============================
// GENERAL HELPERS
// ===============================

const $ = (id) => document.getElementById(id);

function readStore(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}

function saveStore(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getTickets() {
    return readStore(STORAGE_KEY);
}

function getNotifications() {
    return readStore(NOTIFICATION_KEY);
}

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, ch => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[ch]));
}

function timeLabel(value) {
    if (!value) return "Time unavailable";

    const date = new Date(value);

    return Number.isNaN(date.getTime())
        ? "Time unavailable"
        : date.toLocaleString();
}

function statusClass(status = "Pending") {
    return String(status).toLowerCase().replaceAll(" ", "-");
}

let toastTimer;

function showToast(message) {
    $("toast").textContent = message;
    $("toast").classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        $("toast").classList.remove("show");
    }, 3000);
}

// ===============================
// NOTIFICATIONS
// ===============================

function addNotification(ticket, title, message) {
    const items = getNotifications();

    const ticketId = ticket.ticketNumber || ticket.id || "Ticket";

    items.unshift({
        id: (globalThis.crypto && crypto.randomUUID)
            ? crypto.randomUUID()
            : String(Date.now()),
        ticketId,
        title,
        message,
        createdAt: new Date().toISOString(),
        read: false
    });

    saveStore(NOTIFICATION_KEY, items);

    renderNotifications();

    if ("Notification" in window && Notification.permission === "granted") {
        new Notification(title, {
            body: message,
            tag: ticketId
        });
    }
}

// ===============================
// DASHBOARD STATISTICS
// ===============================

function renderStats() {
    const tickets = getTickets();

    $("totalTickets").textContent = tickets.length;

    $("pendingTickets").textContent =
        tickets.filter(t => t.status === "Pending").length;

    $("progressTickets").textContent =
        tickets.filter(t => t.status === "In Progress").length;

    $("resolvedTickets").textContent =
        tickets.filter(t => t.status === "Resolved").length;
}

// ===============================
// RENDER TICKETS
// ===============================

function renderTickets() {
    const tickets = getTickets();

    const root = $("ticketList");

    if (!tickets.length) {
        root.innerHTML =
            '<div class="empty-state">No tickets submitted in this browser yet.</div>';

        renderStats();
        return;
    }

    root.innerHTML = tickets.slice().reverse().map(ticket => {
        const id = ticket.ticketNumber || ticket.id;

        return `
            <article class="ticket-row">

                <div class="ticket-main">

                    <strong>
                        ${escapeHTML(ticket.subject || ticket.category || "Support request")}
                    </strong>

                    <p>
                        ${escapeHTML(ticket.department || ticket.team || "")}
                        ·
                        ${escapeHTML(ticket.category || "")}
                    </p>

                    <div class="ticket-id">
                        ${escapeHTML(id)}
                        ·
                        ${timeLabel(ticket.createdAt)}
                    </div>

                </div>

                <div class="ticket-actions">

                    <span class="status status-${statusClass(ticket.status)}">
                        ${escapeHTML(ticket.status)}
                    </span>

                    <button
                        class="mini-button"
                        data-track="${escapeHTML(id)}"
                    >
                        Track
                    </button>

                </div>

            </article>
        `;
    }).join("");

    root.querySelectorAll("[data-track]").forEach(button => {
        button.addEventListener("click", () => {
            trackTicketFromBackend(button.dataset.track);
        });
    });

    renderStats();
}

// ===============================
// RENDER NOTIFICATIONS
// ===============================

function renderNotifications() {
    const items = getNotifications();

    $("notificationCount").textContent =
        items.filter(item => !item.read).length;

    $("notificationList").innerHTML = items.length
        ? items.map(item => `
            <article class="notification-row ${item.read ? "read" : ""}">

                <span class="notification-dot"></span>

                <div>

                    <strong>${escapeHTML(item.title)}</strong>

                    <p>${escapeHTML(item.message)}</p>

                    <small>
                        ${timeLabel(item.createdAt)}
                        ·
                        ${escapeHTML(item.ticketId)}
                    </small>

                </div>

            </article>
        `).join("")
        : '<div class="empty-state">No notifications yet.</div>';
}

// ===============================
// API REQUEST
// ===============================

async function apiRequest(path, options = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,

        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {})
        }
    });

    const responseText = await response.text();

    let data = null;

    if (responseText) {
        try {
            data = JSON.parse(responseText);
        } catch {
            data = {
                message: responseText
            };
        }
    }

    if (!response.ok) {
        throw new Error(
            data?.message || `Server error (${response.status})`
        );
    }

    return data;
}

// ===============================
// CREATE TICKET API
// ===============================

async function apiCreateTicket(payload) {
    return apiRequest("/tickets", {
        method: "POST",
        body: JSON.stringify(payload)
    });
}

// ===============================
// TRACK TICKET API
// ===============================

async function apiGetTicket(ticketNumber) {
    return apiRequest(
        `/tickets/track/${encodeURIComponent(ticketNumber)}`
    );
}

// ===============================
// NORMALIZE TICKET
// ===============================

function normalizeTicket(ticket) {
    const history = (ticket.statusHistory || []).map(item => ({
        status: item.status,
        at: item.changedAt,
        note: item.changedBy
            ? `Updated by ${item.changedBy}`
            : "Status updated"
    }));

    return {
        ...ticket,
        id: ticket.ticketNumber,
        subject: ticket.subject || ticket.category || "Support request",
        createdAt: ticket.createdAt,
        history
    };
}

// ===============================
// SHOW TRACKING RESULT
// ===============================

function showTracking(ticket) {
    const normalized = normalizeTicket(ticket);

    const root = $("trackingResult");

    const history = normalized.history.length
        ? normalized.history
        : [{
            status: normalized.status,
            at: normalized.updatedAt || normalized.createdAt,
            note: "Current status"
        }];

    root.innerHTML = `
        <div>

            <div class="ticket-id">
                REFERENCE: ${escapeHTML(normalized.ticketNumber)}
            </div>

            <p>
                <strong>${escapeHTML(normalized.subject)}</strong>
            </p>

            <span class="status status-${statusClass(normalized.status)}">
                ${escapeHTML(normalized.status)}
            </span>

            <div class="timeline">

                ${history.map(item => `
                    <div class="timeline-item done">

                        <strong>
                            ${escapeHTML(item.status)}
                        </strong>

                        <p>
                            ${timeLabel(item.at)}
                            ·
                            ${escapeHTML(item.note)}
                        </p>

                    </div>
                `).join("")}

            </div>

        </div>
    `;
}

// ===============================
// TRACK TICKET FROM BACKEND
// ===============================

async function trackTicketFromBackend(ticketNumber) {
    const reference = String(ticketNumber || "").trim();

    if (!reference) {
        showToast("Please enter a Ticket Number.");
        return;
    }

    try {
        const result = await apiGetTicket(reference);

        if (!result?.ticket) {
            throw new Error("Ticket was not found.");
        }

        showTracking(result.ticket);

        $("trackId").value = reference;

    } catch (error) {
        $("trackingResult").innerHTML = `
            <div class="empty-state">
                ${escapeHTML(error.message || "Ticket not found or server unavailable.")}
            </div>
        `;
    }
}

// ===============================
// FILL DROPDOWN
// ===============================

function fillSelect(id, options) {
    const select = $(id);

    options.forEach(item => {
        const option = document.createElement("option");

        option.value = item.value;
        option.textContent = item.label;

        select.appendChild(option);
    });
}

// ===============================
// SUBMIT TICKET
// ===============================

$("ticketForm").addEventListener("submit", async event => {
    event.preventDefault();

    const teamOption = $("team").selectedOptions[0];

    const categoryOption = $("category").selectedOptions[0];

    const studentId = $("identity").value.trim();

    const subject = $("subject").value.trim();

    const description = $("description").value.trim();

    if (!studentId) {
        showToast("Please enter your Student ID.");
        $("identity").focus();
        return;
    }

    if (!teamOption?.value || !categoryOption?.value) {
        showToast("Please select a Support Team and Category.");
        return;
    }

    const payload = {
        studentName: $("studentName").value.trim(),

        studentId,

        email: $("email").value.trim(),

        phone: $("phone").value.trim(),

        department: teamOption.textContent.trim(),

        category: categoryOption.textContent.trim(),

        description: [
            subject ? `Subject: ${subject}` : "",
            description,
            $("link").value.trim()
                ? `Related link: ${$("link").value.trim()}`
                : ""
        ].filter(Boolean).join("\n\n"),

        priority: $("urgent").checked ? "High" : "Medium"
    };

    if (
        !payload.studentName ||
        !payload.email ||
        !payload.description
    ) {
        showToast("Please complete all required fields.");
        return;
    }

    try {
        const result = await apiCreateTicket(payload);

        if (!result?.ticket) {
            throw new Error(
                result?.message || "Ticket could not be created."
            );
        }

        const ticket = normalizeTicket(result.ticket);

        const tickets = getTickets().filter(
            item => item.ticketNumber !== ticket.ticketNumber
        );

        tickets.push(ticket);

        saveStore(STORAGE_KEY, tickets);

        $("ticketForm").reset();

        renderTickets();

        showTracking(result.ticket);

        $("trackId").value = ticket.ticketNumber;

        showToast(
            `Ticket submitted. Reference: ${ticket.ticketNumber}`
        );

        addNotification(
            ticket,
            "Ticket submitted successfully",
            `Your ticket ${ticket.ticketNumber} has been received.`
        );

    } catch (error) {
        showToast(
            error.message ||
            "Could not submit ticket. Check that the backend is running."
        );
    }
});

// ===============================
// TRACK FORM SUBMIT
// ===============================

$("trackForm").addEventListener("submit", event => {
    event.preventDefault();

    trackTicketFromBackend($("trackId").value);
});

// ===============================
// REFRESH BUTTON
// ===============================

$("refreshButton").addEventListener("click", async () => {
    renderTickets();

    renderNotifications();

    await pollBackendUpdates();

    showToast("Your saved ticket list has been refreshed.");
});

// ===============================
// MARK NOTIFICATIONS AS READ
// ===============================

$("markReadButton").addEventListener("click", () => {
    const items = getNotifications().map(item => ({
        ...item,
        read: true
    }));

    saveStore(NOTIFICATION_KEY, items);

    renderNotifications();
});

// ===============================
// NOTIFICATION BUTTON
// ===============================

$("notificationButton").addEventListener("click", () => {
    $("notifications").scrollIntoView({
        behavior: "smooth"
    });
});

// ===============================
// BROWSER NOTIFICATIONS
// ===============================

function enableBrowserNotifications() {
    if ("Notification" in window) {
        Notification.requestPermission().then(result => {
            showToast(
                result === "granted"
                    ? "Browser notifications enabled."
                    : "Browser notifications not enabled."
            );
        });
    }
}

const enableNote = document.createElement("button");

enableNote.className = "secondary-button";
enableNote.type = "button";
enableNote.textContent = "Enable browser notifications";

enableNote.addEventListener(
    "click",
    enableBrowserNotifications
);

$("notifications")
    .querySelector(".section-heading")
    .appendChild(enableNote);

// ===============================
// CHECK BACKEND STATUS UPDATES
// ===============================

async function pollBackendUpdates() {
    const tickets = getTickets();

    let changed = false;

    for (const savedTicket of tickets) {
        const ticketNumber =
            savedTicket.ticketNumber || savedTicket.id;

        if (!ticketNumber) continue;

        try {
            const result = await apiGetTicket(ticketNumber);

            if (!result?.ticket) continue;

            const latest = normalizeTicket(result.ticket);

            if (latest.status !== savedTicket.status) {
                savedTicket.status = latest.status;

                savedTicket.statusHistory =
                    latest.statusHistory;

                savedTicket.history = latest.history;

                changed = true;

                addNotification(
                    latest,
                    "Ticket status updated",
                    `${ticketNumber} is now ${latest.status}.`
                );
            }

        } catch (error) {
            console.warn(
                "Could not refresh ticket",
                ticketNumber,
                error
            );
        }
    }

    if (changed) {
        saveStore(STORAGE_KEY, tickets);

        renderTickets();
    }
}

// ===============================
// INITIALIZE WEBSITE
// ===============================

fillSelect("team", TEAMS);

fillSelect("category", CATEGORIES);

renderTickets();

renderNotifications();

pollBackendUpdates();

setInterval(pollBackendUpdates, 15000);
