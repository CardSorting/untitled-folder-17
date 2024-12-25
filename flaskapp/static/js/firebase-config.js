// Firebase configuration
const firebaseConfig = {
    apiKey: "REDACTED_SECRET",
    authDomain: "irlmbm.firebaseapp.com",
    projectId: "irlmbm",
    storageBucket: "irlmbm.appspot.com",
    messagingSenderId: "982307418356",
    appId: "1:982307418356:web:9ccb5775638f5fb40c2ea1"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
