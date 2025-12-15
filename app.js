if ('serviceWorker' in navigator) {
window.addEventListener('load', () => {
navigator.serviceWorker.register('/sw.js')
.then(registration => {
console.log('Service Worker registered:', registration);
})
.catch(err => {
console.error('Service Worker registration failed:', err);
});
});
}

// Request Notification Permission
if ('Notification' in window) {
    Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
            new Notification('Welcome to My PWA!', {
                body: 'Push notification is enabled.',
                icon: '/images/icons/icon-192x192.png'
            });
        }
    });
}