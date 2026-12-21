// A Firebase-konzolból (Project settings → Your apps → Web app) másold ide a firebaseConfig értékeit.
// Ezek nem titkos adatok: a hozzáférést a Firestore szabályai (firestore.rules) védik.
export const firebaseConfig = {
  apiKey: "AIzaSyDUu_S9O73LpR0Kc77HwZ9mZdhcPIFr6m8",
  authDomain: "agresszio-kodolo.firebaseapp.com",
  projectId: "agresszio-kodolo",
  storageBucket: "agresszio-kodolo.firebasestorage.app",
  messagingSenderId: "930712206855",
  appId: "1:930712206855:web:4d41cf356824b63aeb74a2"
};
// A felhasználónevekből így lesz belépési azonosító: kodolo01 -> kodolo01@kodolo.local
export const DOMAIN = "kodolo.local";
// Adminok (projektvezető). Ugyanezt a címet a firestore.rules fájlban is át kell írni.
export const ADMINS = ["marton@kodolo.local"];
