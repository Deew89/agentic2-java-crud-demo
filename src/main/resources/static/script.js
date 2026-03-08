const API_URL = '/users';

// Load users on page load
document.addEventListener('DOMContentLoaded', loadUsers);

async function loadUsers() {
    try {
        const response = await fetch(API_URL);
        const users = await response.json();
        
        const userList = document.getElementById('userList');
        userList.innerHTML = '';
        
        users.forEach(user => {
            const li = document.createElement('li');
            
            const nameSpan = document.createElement('span');
            nameSpan.textContent = user.name;
            
            const actionsDiv = document.createElement('div');
            actionsDiv.className = 'actions';
            
            const editBtn = document.createElement('button');
            editBtn.textContent = 'Edit';
            editBtn.className = 'btn-edit';
            editBtn.onclick = () => updateUser(user.id, user.name);
            
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.className = 'btn-delete';
            deleteBtn.onclick = () => deleteUser(user.id);
            
            actionsDiv.appendChild(editBtn);
            actionsDiv.appendChild(deleteBtn);
            
            li.appendChild(nameSpan);
            li.appendChild(actionsDiv);
            
            userList.appendChild(li);
        });
    } catch (error) {
        console.error('Error loading users:', error);
    }
}

async function createUser() {
    const nameInput = document.getElementById('nameInput');
    const name = nameInput.value.trim();
    
    if (!name) return;
    
    try {
        await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name: name })
        });
        
        nameInput.value = '';
        loadUsers();
    } catch (error) {
        console.error('Error creating user:', error);
    }
}

async function updateUser(id, currentName) {
    const newName = prompt('Edit name:', currentName);
    
    if (newName && newName.trim() !== '' && newName !== currentName) {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name: newName.trim() })
            });
            
            loadUsers();
        } catch (error) {
            console.error('Error updating user:', error);
        }
    }
}

async function deleteUser(id) {
    if (confirm('Are you sure you want to delete this user?')) {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });
            
            loadUsers();
        } catch (error) {
            console.error('Error deleting user:', error);
        }
    }
}
