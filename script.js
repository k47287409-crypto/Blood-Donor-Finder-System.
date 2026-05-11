// 10 Fixed Donors Data
const donors = [
    { name: "Ahmed Raza", group: "O+", city: "Lahore", area: "Model Town", status: "Verified Donor" },
    { name: "Sana Malik", group: "B+", city: "Karachi", area: "Gulshan-e-Iqbal", status: "Available" },
    { name: "Zubair Sheikh", group: "A-", city: "Islamabad", area: "Blue Area", status: "Busy" },
    { name: "Fatima Ali", group: "AB+", city: "Lahore", area: "Johar Town", status: "Available" },
    { name: "Usman Khan", group: "O-", city: "Peshawar", area: "Hayatabad", status: "Verified" },
    { name: "Ayesha Bibi", group: "B-", city: "Faisalabad", area: "People's Colony", status: "Available" },
    { name: "Hamza Javed", group: "A+", city: "Multan", area: "Gulgasht", status: "Available" },
    { name: "Zainab Noor", group: "O+", city: "Rawalpindi", area: "Saddar", status: "Verified" },
    { name: "Bilal Ahmed", group: "B+", city: "Quetta", area: "Cantt", status: "Busy" },
    { name: "Hina Pervez", group: "AB-", city: "Sialkot", area: "Model Town", status: "Available" }
];

function displayDonors(list) {
    const resultsArea = document.getElementById('resultsArea');
    const countBadge = document.getElementById('donorCount');

    if (!resultsArea || !countBadge) return;

    // Count update
    countBadge.innerText = `${list.length} Donors Found`;
    resultsArea.innerHTML = "";

    if (list.length === 0) {
        resultsArea.innerHTML = `<div class="text-center py-5 text-muted">No donors found for this selection.</div>`;
        return;
    }

    // Donors list render karna
    list.forEach(donor => {
        resultsArea.innerHTML += `
            <div class="card donor-card p-3 mb-3 border-0 shadow-sm" style="border-radius:12px; background:white;">
                <div class="d-flex align-items-center">
                    <div class="text-center me-3" style="width: 70px; border-right: 1px solid #eee;">
                        <h4 class="text-danger fw-bold mb-0">${donor.group}</h4>
                    </div>
                    <div>
                        <h6 class="fw-bold mb-0">${donor.name}</h6>
                        <p class="text-muted small mb-0">${donor.area}, ${donor.city}</p>
                        <span class="badge bg-success-subtle text-success small">${donor.status}</span>
                    </div>
                </div>
            </div>`;
    });
}

// Filter function
function applyFilters() {
    const selectedGroup = document.getElementById('bloodGroup').value;
    const cityInput = document.getElementById('citySearch').value.toLowerCase().trim();

    const filtered = donors.filter(d => {
        const matchGroup = (selectedGroup === "Any Group" || d.group === selectedGroup);
        const matchCity = d.city.toLowerCase().includes(cityInput) || cityInput === "";
        return matchGroup && matchCity;
    });

    displayDonors(filtered);
}

// Page load hote hi 10 donors dikhao
window.onload = () => displayDonors(donors);