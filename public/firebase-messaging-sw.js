importScripts('https://www.gstatic.com/firebasejs/12.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.0.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyBsB-blw8dHF8DYdhPuDyYC0PzHRqEAPao',
  authDomain: 'jeudelarc-8eb0e.firebaseapp.com',
  projectId: 'jeudelarc-8eb0e',
  storageBucket: 'jeudelarc-8eb0e.firebasestorage.app',
  messagingSenderId: '631574918669',
  appId: '1:631574918669:web:dae51e15d465bc2d624744',
  measurementId: 'G-ZDP4LXRYHG',
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    console.log('[firebase-messaging-sw.js] Received background message ', payload);
  self.registration.showNotification(payload.notification?.title || 'Notification Title', {
    body: payload.notification?.body || '',
    icon: '/icons/icon-192x192.png',
  });
});
