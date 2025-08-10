// File: client.js
import { io } from 'socket.io-client';
const socket = io();

// User profile data - will be set after login
let name = null;
let age = null;
let sex = null;
// let isLoggedIn = false;
let isLoggedIn = true;

// Login form elements
const loginModal = document.getElementById('loginModal');
const loginForm = document.getElementById('loginForm');
const nameInput = document.getElementById('nameInput');
const ageInput = document.getElementById('ageInput');
const sexInput = document.getElementById('sexInput');
const mainApp = document.getElementById('mainApp');


// Handle login form submission
loginForm.addEventListener('submit', (e) => {
    e.preventDefault(); //prevents browsers default actions.. here: it prevent page from reloading when submit button is clicked
    
    // Get form values
    name = nameInput.value.trim();
    age = ageInput.value;
    sex = sexInput.value;
    
    // Validate inputs
    if (!name || !age || !sex) {
        alert('Please fill in all fields');
        return;
    }
    
    // Set login status
    isLoggedIn = true;
    
    // Hide login modal and show main app
    loginModal.style.display = 'none';
    mainApp.style.display = 'block';
    
    // Now register user with server
    socket.emit('user-online', { name, age, sex });
    
});
// check
// login confirmation
socket.on('login-success', () => {
    console.log(`User ${name} logged in successfully...`);
});

// Only connect socket events after login
socket.on('connect', () => {
    console.log('Connected to server');
});

// Get existing DOM elements from HTML
const joinBtn = document.getElementById('joinBtn');
const leaveBtn = document.getElementById('leaveBtn');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const chatMessages = document.getElementById('chatMessages');
const roomStatus = document.getElementById('roomStatus');
const activeUsersEl = document.getElementById('activeUsers');
const maleUsersEl = document.getElementById('maleUsers');
const femaleUsersEl = document.getElementById('femaleUsers');


// Track chat state
let isInRoom = false;
let isInChat = false;


socket.on('user-joined', name => {
    appendMessage(name, "Joined the Chat");
});

socket.on('user-left', name => {
    appendMessage(`${name}`, "Left the Chat");
});  

socket.on('receive', data => {
    appendMessage(`${data.name}`, data.message);
});

// When paired with another user
socket.on('paired', ({ partner }) => {
    appendMessage("System", `You are now chatting with: ${partner}`);
    joinBtn.innerText = "Leave Chat";
    joinBtn.className = "bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200";
    isInChat = true;
    roomStatus.textContent = `Connected to ${partner}`;
    roomStatus.className = 'text-sm text-green-400';
    
    // Enable messaging
    messageInput.disabled = false;
    sendBtn.disabled = false;
    messageInput.focus();
});

// When partner leaves
socket.on('partner-left', (data) => {
    appendMessage("System", data.msg);
    joinBtn.innerText = "Join Room";
    joinBtn.className = "bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200";
    isInChat = false;
    roomStatus.textContent = 'Looking for someone to chat with...';
    roomStatus.className = 'text-sm text-yellow-400';
    
    // Disable messaging
    messageInput.disabled = true;
    sendBtn.disabled = true;
    messageInput.value = '';
});

socket.on('you-left', (data) => {
    appendMessage("System", data.msg);
    joinBtn.innerText = "Join Room";
    joinBtn.className = "bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200";
    isInChat = false;
    isInRoom = false;
    roomStatus.textContent = 'Click "Join Room" to start chatting with random people';
    roomStatus.className = 'text-sm text-gray-400';
    
    // Disable messaging
    messageInput.disabled = true;
    sendBtn.disabled = true;
    messageInput.value = '';
});

// Join button event listener
joinBtn.addEventListener('click', () => {
    if (!isLoggedIn) {
        alert('Please login first!');
        return;
    }
    
    if (!isInChat) {
        socket.emit('join-chat');
        leaveBtn.disabled = false;
        joinBtn.disabled = true;
        joinBtn.innerText = "Finding Partner...";
        joinBtn.className = "bg-gray-600 text-white px-4 py-2 rounded-lg font-medium cursor-not-allowed";
        roomStatus.textContent = 'Looking for a chat partner...';
        roomStatus.className = 'text-sm text-yellow-400';
    }
});

// Leave button event listener
leaveBtn.addEventListener('click', () => {
    if (!isLoggedIn) {
        alert('Please login first!');
        return;
    }
    
    if (isInChat) {
        socket.emit('leave-chat');
        leaveBtn.disabled = true;
        joinBtn.disabled = false;
        handleLeave();
    }
});

// Send message event listener
sendBtn.addEventListener('click', () => {
    if (!isLoggedIn) {
        alert('Please login first!');
        return;
    }
    sendMessage();
});

// Enter key to send message
messageInput.addEventListener('keypress', (e) => {
    if (!isLoggedIn) {
        alert('Please login first!');
        return;
    }
    
    if (e.key === 'Enter') {
        sendMessage();
    }
});

function sendMessage() {
    const message = messageInput.value.trim();
    if (message && isInChat) {
        appendMessage("You", message);
        socket.emit('send', message);
        messageInput.value = '';
    }
}

// Function to append message to chat
function appendMessage(sender, message) {
    const messageEl = document.createElement('div');
    const isOwn = sender === "You";
    messageEl.className = `flex ${isOwn ? 'justify-end' : 'justify-start'}`;
    
    const messageContent = document.createElement('div');
    messageContent.className = `max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
        isOwn 
        ? 'bg-blue-600 text-white' 
        : sender === "System" 
        ? 'bg-gray-600 text-gray-200' 
        : 'bg-gray-700 text-white'
    }`;
    
    if (sender !== "System") {
        const usernameEl = document.createElement('div');
        usernameEl.className = 'text-xs opacity-75 mb-1';
        usernameEl.textContent = sender;
        messageContent.appendChild(usernameEl);
    }
    
    const textEl = document.createElement('div');
    textEl.textContent = message;
    messageContent.appendChild(textEl);
    
    messageEl.appendChild(messageContent);
    chatMessages.appendChild(messageEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleLeave() {
    joinBtn.innerText = "Join Room";
    joinBtn.className = "bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200";
    joinBtn.disabled = false;
    isInChat = false;
    roomStatus.textContent = 'Click "Join Room" to start chatting with random people';
    roomStatus.className = 'text-sm text-gray-400';
    
    // Clear chat messages
    chatMessages.innerHTML = '';
    appendMessage("System", "You left the chat. Click 'Join Room' to find a new partner.");
}

// Function to update user count
function updateUserCount() {
    fetch('/users')
        .then(res => res.json())
        .then(users => {
            const total = users.length;
            const male = Math.floor(total * 0.6);
            const female = total - male;
            
            if (activeUsersEl) activeUsersEl.textContent = total;
            if (maleUsersEl) maleUsersEl.textContent = male;
            if (femaleUsersEl) femaleUsersEl.textContent = female;
        })
        .catch(error => {
            console.error('Error fetching user count:', error);
        });
}

// Update user count periodically
updateUserCount();
setInterval(updateUserCount, 5000);