const userList = document.querySelector('.user-list');

async function fetchUsers() {
    userList.innerHTML = "";
    let res = await fetch('http://localhost:3010/users');
    if (!res.ok) {
        console.error("Erro ao buscar usuários.");
        return;
    }
    let users = await res.json();
    users.forEach(user => {
        let row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
        `;
        userList.appendChild(row);
    });
}

fetchUsers();