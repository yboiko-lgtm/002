const adminCredentials = {
    username: 'admin',
    password: 'admin'
};

const secretKey = 'mysecretkey';

function encrypt(text, key) {
    let encryptedText = '';
    for (let i = 0; i < text.length; i++) {
        let charCode = text.charCodeAt(i) + key.charCodeAt(i % key.length);
        encryptedText += String.fromCharCode(charCode);
    }
    return btoa(encryptedText); 
}

function decrypt(encryptedText, key) {
    let text = atob(encryptedText); 
    let decryptedText = '';
    for (let i = 0; i < text.length; i++) {
        let charCode = text.charCodeAt(i) - key.charCodeAt(i % key.length);
        decryptedText += String.fromCharCode(charCode);
    }
    return decryptedText;
}

const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const username = document.getElementById('register-username').value;
        const password = document.getElementById('register-password').value;

        const encryptedPassword = encrypt(password, secretKey);

        let users = JSON.parse(localStorage.getItem('users')) || [];
        users.push({ username: username, password: encryptedPassword });
        localStorage.setItem('users', JSON.stringify(users));

        alert('Реєстрація успішна!');
    });
}


const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;

        if (username === adminCredentials.username && password === adminCredentials.password) {
            window.location.href = 'admin.html';
            return;
        }

        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.username === username);

        if (user && decrypt(user.password, secretKey) === password) {
            window.location.href = 'user.html';
        } else {
            alert('Неправильне ім\'я користувача або пароль.');
        }
    });
}


function loadUsersForAdmin() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const tableBody = document.querySelector('#users-table tbody');

    tableBody.innerHTML = ''; 

    users.forEach(user => {
        const decryptedPassword = decrypt(user.password, secretKey);
        const row = `<tr>
                        <td>${user.username}</td>
                        <td>${decryptedPassword}</td>
                     </tr>`;
        tableBody.innerHTML += row;
    });
}