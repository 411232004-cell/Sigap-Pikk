// Service worker untuk Firebase Cloud Messaging (notifikasi push).
// Konfigurasi diambil dari query string yang dikirim saat register,
// atau isi langsung nilai di bawah ini dengan konfigurasi Firebase Anda.

importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

const params = new URL(self.location.href).searchParams;

firebase.initializeApp({
  apiKey: params.get("apiKey") || "FIREBASE_API_KEY",
  authDomain: params.get("authDomain") || "FIREBASE_AUTH_DOMAIN",
  projectId: params.get("projectId") || "FIREBASE_PROJECT_ID",
  storageBucket: params.get("storageBucket") || "FIREBASE_STORAGE_BUCKET",
  messagingSenderId: params.get("messagingSenderId") || "FIREBASE_MESSAGING_SENDER_ID",
  appId: params.get("appId") || "FIREBASE_APP_ID",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const { title, body, icon } = payload.notification || {};
  self.registration.showNotification(title || "PIK PKK", {
    body: body || "",
    icon: icon || "/images/logo-pkk.png",
  });
});
