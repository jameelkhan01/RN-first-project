// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyCe8969EWJrrqkMEhdlH3KQReZMN1lBx0U',
  authDomain: 'rnfirebase-5b742.firebaseapp.com',
  projectId: 'rnfirebase-5b742',
  storageBucket: 'rnfirebase-5b742.firebasestorage.app',
  messagingSenderId: '551805132897',
  appId: '1:551805132897:web:da2a626eabd45288a40a20',
  measurementId: 'G-8HFZRPJJM4',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
