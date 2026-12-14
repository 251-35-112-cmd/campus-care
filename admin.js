
// Campus Support Admin Dashboard

const API_BASE_URL = "https://campus-care-backend-295t.onrender.com/api";
const TOKEN_KEY = "campus_support_admin_token";

const $ = id => document.getElementById(id);

let allTickets = [];

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, ch => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[ch]));
}

function statusClass(status = "Pending") {
    return String(status).toLowerCase().replaceAll(" ", "-");
}

function showMessage(id, message, success = false) {
    const node = $(id);

    node.textContent = message || "";
    node.classList.toggle("success", success);
}

let toastTimer;

function toast(message) {
    $("toast").textContent = message;
    $("toast").classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        $("toast").classList.remove("show");
    }, 2600);
}


// ===============================
// API REQUEST
// ===============================

async function apiRequest(path, options = {}) {

    const token = localStorage.getItem(TOKEN_KEY);

    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,

        headers: {
            "Content-Type": "application/json",

            ...(token
                ? { Authorization: `Bearer ${token}` }
                : {}),

            ...(options.headers || {})
        }
    });

    const raw = await response.text();

    let data = {};

    if (raw) {
        try {
            data = JSON.parse(raw);
        } catch {
            data = { message: raw };
        }
    }

    if (!response.ok) {
        throw new Error(
            data.message || `Request failed (${response.status})`
        );
    }

    return data;
}


// ===============================
// LOGIN / LOGOUT
// ===============================

function showDashboard() {
    $("loginSection").classList.add("hidden");
    $("dashboardSection").classList.remove("hidden");
    $("logoutButton").classList.remove("hidden");
}

function showLogin() {
    $("dashboardSection").classList.add("hidden");
    $("loginSection").classList.remove("hidden");
    $("logoutButton").classList.add("hidden");
}

async function login(event) {

    event.preventDefault();

    showMessage("loginMessage", "Signing in...");

    try {

        const result = await apiRequest("/admin/login", {
            method: "POST",

            body: JSON.stringify({
                email: $("adminEmail").value.trim(),
                password: $("adminPassword").value
            })
        });

        const token =
            result.token ||
            result.adminToken ||
            result.data?.token;

        if (!result.success || !token) {
            throw new Error(
                result.message ||
                "Authentication token was not received."
            );
        }

        localStorage.setItem(TOKEN_KEY, token);

        $("adminPassword").value = "";

        showDashboard();

        await loadDashboard();

        showMessage("loginMessage", "");

    } catch (error) {

        showMessage(
            "loginMessage",
            error.message || "Login failed."
        );

    }
}


// ===============================
// DASHBOARD STATISTICS
// ===============================

function renderStats(tickets) {

    $("totalCount").textContent = tickets.length;

    $("pendingCount").textContent =
        tickets.filter(t => t.status === "Pending").length;

    $("progressCount").textContent =
        tickets.filter(t => t.status === "In Progress").length;

    $("resolvedCount").textContent =
        tickets.filter(t => t.status === "Resolved").length;
}


// ===============================
// DEPARTMENT FILTER
// ===============================

function fillDepartmentFilter(tickets) {

    const select = $("departmentFilter");

    const current = select.value;

    const departments = [
        ...new Set(
            tickets.map(t => t.department).filter(Boolean)
        )
    ].sort();

    select.innerHTML =
        '<option value="">All departments</option>' +

        departments.map(department => `
            <option value="${escapeHTML(department)}">
                ${escapeHTML(department)}
            </option>
        `).join("");

    if (departments.includes(current)) {
        select.value = current;
    }
}


// ===============================
// SEARCH AND FILTER
// ===============================

function filteredTickets() {

    const query =
        $("searchInput").value.trim().toLowerCase();

    const status = $("statusFilter").value;

    const department = $("departmentFilter").value;

    return allTickets.filter(ticket => {

        const searchable = [
            ticket.ticketNumber,
            ticket.studentName,
            ticket.studentId,
            ticket.email,
            ticket.phone,
            ticket.department,
            ticket.category,
            ticket.description
        ].join(" ").toLowerCase();

        return (
            (!query || searchable.includes(query)) &&
            (!status || ticket.status === status) &&
            (!department || ticket.department === department)
        );
    });
}


// ===============================
// DISPLAY TICKETS
// ===============================

function renderTickets() {

    const tickets = filteredTickets();

    const body = $("ticketTableBody");

    if (!tickets.length) {

        body.innerHTML = `
            <tr>
                <td colspan="8" class="empty">
                    No matching tickets found.
                </td>
            </tr>
        `;

        return;
    }

    body.innerHTML = tickets.map(ticket => {

        const id = escapeHTML(ticket._id || "");

        const ticketNumber =
            escapeHTML(ticket.ticketNumber || "Ticket");

        const description = String(ticket.description || "");

        const shortDescription =
            description.length > 115
                ? description.slice(0, 115) + "…"
                : description;

        return `
            <tr>

                <td>
                    <span class="ticket-ref">
                        ${ticketNumber}
                    </span>

                    <small>
                        ${ticket.createdAt
                            ? new Date(ticket.createdAt).toLocaleString()
                            : ""}
                    </small>
                </td>

                <td>
                    <strong>
                        ${escapeHTML(ticket.studentName || "—")}
                    </strong>

                    <small>
                        ID: ${escapeHTML(ticket.studentId || "—")}
                        <br>
                        ${escapeHTML(ticket.email || "")}
                    </small>
                </td>

                <td>
                    ${escapeHTML(ticket.phone || "Not provided")}
                </td>

                <td>
                    ${escapeHTML(ticket.department || "—")}

                    <small>
                        ${escapeHTML(ticket.category || "—")}
                    </small>
                </td>

                <td>
                    ${escapeHTML(shortDescription)}
                </td>

                <td>
                    <span class="priority-${escapeHTML(
                        String(ticket.priority || "Medium").toLowerCase()
                    )}">
                        ${escapeHTML(ticket.priority || "Medium")}
                    </span>
                </td>

                <td>
                    <span class="status status-${statusClass(ticket.status)}">
                        ${escapeHTML(ticket.status || "Pending")}
                    </span>
                </td>

                <td>
                    <div class="update-cell">

                        <select
                            id="status-${id}"
                            aria-label="New status for ${ticketNumber}"
                        >
                            ${["Pending", "In Progress", "Resolved"]
                                .map(status => `
                                    <option
                                        ${status === ticket.status
                                            ? "selected"
                                            : ""}
                                    >
                                        ${status}
                                    </option>
                                `).join("")}
                        </select>

                        <button
                            type="button"
                            data-update="${id}"
                        >
                            Save
                        </button>

                    </div>
                </td>

            </tr>
        `;

    }).join("");


    body.querySelectorAll("[data-update]").forEach(button => {

        button.addEventListener("click", () => {
            updateStatus(button.dataset.update);
        });

    });

}


// ===============================
// LOAD DASHBOARD
// ===============================

async function loadDashboard() {

    showMessage("dashboardMessage", "Loading tickets...");

    try {

        const result = await apiRequest("/tickets");

        allTickets = Array.isArray(result.tickets)
            ? result.tickets
            : [];

        renderStats(allTickets);

        fillDepartmentFilter(allTickets);

        renderTickets();

        showMessage(
            "dashboardMessage",
            `${allTickets.length} ticket(s) loaded.`,
            true
        );

    } catch (error) {

        showMessage(
            "dashboardMessage",
            error.message || "Could not load tickets."
        );

        if (/token|unauthorized|admin/i.test(error.message)) {

            localStorage.removeItem(TOKEN_KEY);

            showLogin();
        }
    }
}


// ===============================
// UPDATE TICKET STATUS
// ===============================

async function updateStatus(id) {

    const select = $(`status-${id}`);

    if (!select) return;

    try {

        await apiRequest(
            `/tickets/${encodeURIComponent(id)}/status`,
            {
                method: "PUT",

                body: JSON.stringify({
                    status: select.value
                })
            }
        );

        toast("Ticket status updated.");

        await loadDashboard();

    } catch (error) {

        toast(
            error.message || "Could not update ticket status."
        );

    }
}


// ===============================
// EVENT LISTENERS
// ===============================

$("loginForm").addEventListener("submit", login);

$("refreshButton").addEventListener("click", loadDashboard);

$("searchInput").addEventListener("input", renderTickets);

$("statusFilter").addEventListener("change", renderTickets);

$("departmentFilter").addEventListener("change", renderTickets);

$("logoutButton").addEventListener("click", () => {

    localStorage.removeItem(TOKEN_KEY);

    allTickets = [];

    showLogin();

    toast("Logged out.");

});


// ===============================
// INITIALIZE
// ===============================

if (localStorage.getItem(TOKEN_KEY)) {

    showDashboard();

    loadDashboard();

} else {

    showLogin();

}
