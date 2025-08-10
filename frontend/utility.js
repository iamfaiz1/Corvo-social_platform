
// Application state
let isInRoom = false;
let activeUsers = { total: 0, male: 0, female: 0 };
let messages = [];

// DOM elements
const joinBtn = document.getElementById('joinBtn');
const leaveBtn = document.getElementById('leaveBtn');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const chatMessages = document.getElementById('chatMessages');
const roomStatus = document.getElementById('roomStatus');
const activeUsersEl = document.getElementById('activeUsers');
const maleUsersEl = document.getElementById('maleUsers');
const femaleUsersEl = document.getElementById('femaleUsers');
const navButtons = document.querySelectorAll('.nav-btn');

// Initialize application
function init() {
    updateActiveUsers();
    setupEventListeners();
    setActiveNavButton('home');
}

// Event listeners
function setupEventListeners() {
    joinBtn.addEventListener('click', joinRoom);
    leaveBtn.addEventListener('click', leaveRoom);
    sendBtn.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Navigation buttons
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            setActiveNavButton(tab);
            // In a real app, this would navigate to different pages/sections
            if (tab !== 'home') {
                showComingSoon(tab);
            }
        });
    });
}

// Join room functionality
function joinRoom() {
    isInRoom = true;
    joinBtn.disabled = true;
    leaveBtn.disabled = false;
    messageInput.disabled = false;
    sendBtn.disabled = false;
    
    // roomStatus.textContent = 'Connected to random chat room';
    // roomStatus.className = 'text-sm text-green-400';
    
    // Simulate user joining
    // activeUsers.total = Math.floor(Math.random() * 50) + 10;
    // activeUsers.male = Math.floor(activeUsers.total * 0.6);
    // activeUsers.female = activeUsers.total - activeUsers.male;
    // updateActiveUsers();
    
    // Clear welcome message
    chatMessages.innerHTML = '';
    
    // Add system message
    // addSystemMessage('You joined the chat room');
    
    // Simulate some activity
    // setTimeout(() => {
    //     addMessage('RandomUser' + Math.floor(Math.random() * 1000), 'Hey everyone! 👋', false);
    // }, 2000);
    
    // messageInput.focus();
}

// Leave room functionality
function leaveRoom() {
    isInRoom = false;
    joinBtn.disabled = false;
    leaveBtn.disabled = true;
    messageInput.disabled = true;
    sendBtn.disabled = true;
    messageInput.value = '';
    
    // roomStatus.textContent = 'Disconnected from chat room';
    // roomStatus.className = 'text-sm text-red-400';
    
    // Reset user count
    // activeUsers = { total: 0, male: 0, female: 0 };
    // updateActiveUsers();
    
    // Add system message
    // addSystemMessage('You left the chat room');
    
    setTimeout(() => {
        roomStatus.textContent = 'Click "Join Room" to start chatting with random people';
        roomStatus.className = 'text-sm text-gray-400';
    }, 3000);
}

// Send message functionality
function sendMessage() {
    // const message = messageInput.value.trim();
    // if (message && isInRoom) {
    //     addMessage('You', message, true);
    //     messageInput.value = '';
        
    //     // Simulate response from another user
    //     setTimeout(() => {
    //         const responses = [
    //             'That\'s interesting!',
    //             'I agree!',
    //             'Cool! 😊',
    //             'Nice to meet you!',
    //             'How are you doing?',
    //             'What\'s your favorite hobby?',
    //             'Where are you from?'
    //         ];
    //         const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    //         addMessage('RandomUser' + Math.floor(Math.random() * 1000), randomResponse, false);
    //     }, 1000 + Math.random() * 2000);
    // }
}

// Add message to chat
function addMessage(username, message, isOwn) {
    const messageEl = document.createElement('div');
    messageEl.className = `flex ${isOwn ? 'justify-end' : 'justify-start'}`;
    
    const messageContent = document.createElement('div');
    messageContent.className = `max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
        isOwn 
        ? 'bg-blue-600 text-white' 
        : 'bg-gray-700 text-white'
    }`;
    
    const usernameEl = document.createElement('div');
    usernameEl.className = 'text-xs opacity-75 mb-1';
    usernameEl.textContent = username;
    
    const textEl = document.createElement('div');
    textEl.textContent = message;
    
    messageContent.appendChild(usernameEl);
    messageContent.appendChild(textEl);
    messageEl.appendChild(messageContent);
    
    chatMessages.appendChild(messageEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Add system message
function addSystemMessage(message) {
    const messageEl = document.createElement('div');
    messageEl.className = 'text-center text-gray-500 text-sm py-2';
    messageEl.textContent = message;
    chatMessages.appendChild(messageEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Update active users display
function updateActiveUsers() {
    activeUsersEl.textContent = activeUsers.total;
    maleUsersEl.textContent = activeUsers.male;
    femaleUsersEl.textContent = activeUsers.female;
}

// Set active navigation button
function setActiveNavButton(activeTab) {
    navButtons.forEach(btn => {
        if (btn.dataset.tab === activeTab) {
            btn.className = 'nav-btn py-3 px-2 hover:text-white focus:outline-none transition-colors duration-200 text-blue-400';
        } else {
            btn.className = 'nav-btn py-3 px-2 hover:text-white focus:outline-none transition-colors duration-200 text-gray-400';
        }
    });
}

// Show coming soon message for other navigation items
function showComingSoon(feature) {
    const capitalizedFeature = feature.charAt(0).toUpperCase() + feature.slice(1);
    addSystemMessage(`${capitalizedFeature} feature coming soon!`);
}



// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

