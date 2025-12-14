const firebaseConfig = {
    apiKey: "AIzaSyBFhTWt28WfZl9QDFUN8RuUoY852_e8tYc",
    authDomain: "gym-project-89d2d.firebaseapp.com",
    databaseURL: "https://gym-project-89d2d-default-rtdb.firebaseio.com/",
    projectId: "gym-project-89d2d",
    storageBucket: "gym-project-89d2d.firebasestorage.app",
    messagingSenderId: "423999273626",
    appId: "1:423999273626:web:bceae87a03da4b7fc3bd23",
  };

const app = firebase.initializeApp(firebaseConfig);
const db = firebase.database();

const nameInput = document.getElementById("name");
const lastNameInput = document.getElementById("lastname");
const membershipSelect = document.getElementById("membership");
const addBtn = document.getElementById("addBtn");
const memberList = document.getElementById("memberList");

addBtn.addEventListener("click", () => {
    const name = nameInput.value;
    const lastName = lastNameInput.value;
    const membership = membershipSelect.value;

    if (name === "" || lastName === "") {
        alert("Please fill all fields");
        return;
    }

    db.ref("members").push({
        name: name,
        lastName: lastName,
        membership: membership,
        active: true
    });

    nameInput.value = "";
    lastNameInput.value = "";
});

db.ref("members").on("value", snapshot => {
    memberList.innerHTML = "";
    const data = snapshot.val();

    for (let id in data) {
        const member = data[id];

        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${member.name} ${member.lastName}</strong><br>
            Membership: ${member.membership}<br>
            Status: ${member.active ? "Active" : "Inactive"}
            <div class="member-actions">
                <button onclick="toggleStatus('${id}', ${member.active})">Toggle</button>
                <button onclick="deleteMember('${id}')">Delete</button>
            </div>
        `;

        memberList.appendChild(li);
    }
});

function toggleStatus(id, currentStatus) {
    db.ref("members/" + id).update({
        active: !currentStatus
    });
}

function deleteMember(id) {
    db.ref("members/" + id).remove();
}


