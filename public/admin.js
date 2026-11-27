const workshops = document.getElementById('workshops');
const refresh = document.getElementById('refresh');
const summary = document.getElementById('summary');
const message = document.getElementById('message');
const bookings = document.getElementById('bookings');
let version = 0;
async function loadWorkshops() {
    try {
        const response = await fetch('/api/workshops');
        const data = await response.json();
        if (!response.ok) throw new Error(data.error);
        for (const workshop of data) {
            const option = document.createElement('option');
            option.value = workshop.id;
            option.textContent = workshop.title;
            workshops.appendChild(option);
        }
    } catch (error) { message.textContent = error.message; }
}
async function loadBookings() {
    const request = ++version;
    const id = workshops.value;
    refresh.disabled = !id;
    summary.hidden = true;
    message.textContent = '';
    if (!id) return;
    try {
        const response = await fetch(`/api/workshops/${id}/bookings`, {cache:'no-store'});
        const data = await response.json();
        if (request !== version) return;
        if (!response.ok) throw new Error(data.error);
        document.getElementById('total').textContent = data.total_bookings;
        document.getElementById('available').textContent = data.available;
        bookings.replaceChildren();
        for (const booking of data.bookings) {
            const row = bookings.insertRow();
            row.insertCell().textContent = booking.reference;
            row.insertCell().textContent = booking.student_name;
        }
        if (!data.bookings.length) {
            const cell = bookings.insertRow().insertCell();
            cell.colSpan = 2;
            cell.textContent = 'No bookings yet';
        }
        summary.hidden = false;
    } catch (error) { if (request === version) message.textContent = error.message; }
}
workshops.addEventListener('change', loadBookings);
refresh.addEventListener('click', loadBookings);
loadWorkshops();
