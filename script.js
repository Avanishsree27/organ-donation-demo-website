let donorList = [];

document.getElementById("donorForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let blood = document.getElementById("blood").value;
    let city = document.getElementById("city").value;

    let organCheckboxes = document.querySelectorAll(".organs input:checked");
    let organs = Array.from(organCheckboxes).map(cb => cb.value);

    if (organs.length === 0) {
        alert("Please select at least one organ.");
        return;
    }

    let donor = {
        name,
        blood,
        organs: organs.join(", "),
        phone
    };

    donorList.push(donor);
    displayDonors();
    this.reset();
});

function displayDonors() {
    let tbody = document.querySelector("#donorTable tbody");
    tbody.innerHTML = "";

    donorList.forEach(d => {
        let row = `
            <tr>
                <td>${d.name}</td>
                <td>${d.blood}</td>
                <td>${d.organs}</td>
                <td>${d.phone}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

document.getElementById("search").addEventListener("input", function(){
    let q = this.value.toLowerCase();
    let rows = document.querySelectorAll("#donorTable tbody tr");

    rows.forEach(r => {
        let text = r.innerText.toLowerCase();
        r.style.display = text.includes(q) ? "" : "none";
    });
});
