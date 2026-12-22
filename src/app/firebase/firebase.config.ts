import { initializeApp } from 'firebase/app';

export const firebaseConfig = {
  apiKey: 'AIzaSyBsB-blw8dHF8DYdhPuDyYC0PzHRqEAPao',
  authDomain: 'jeudelarc-8eb0e.firebaseapp.com',
  projectId: 'jeudelarc-8eb0e',
  storageBucket: 'jeudelarc-8eb0e.firebasestorage.app',
  messagingSenderId: '631574918669',
  appId: '1:631574918669:web:dae51e15d465bc2d624744',
  measurementId: 'G-ZDP4LXRYHG',
};
export const vapidKey = 'BCOX_Gd3y1Wo7ys5gU6U4S1k-Cg4iuJOEm7DJh5l9aJTXlJ1tcpley6cEjq6P3rpczbQ76ewA0ADhztNBWMODfs';

export const firebaseApp = initializeApp(firebaseConfig);

