export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function getFirebaseAuthErrorMessage(error) {
  const code = error?.code || "";

  const messages = {
    "auth/invalid-credential": "Invalid email or password",
    "auth/wrong-password": "Invalid email or password",
    "auth/user-not-found": "Invalid email or password",
    "auth/email-already-in-use": "This email is already registered",
    "auth/weak-password": "Password should be at least 6 characters",
    "auth/invalid-email": "Please enter a valid email address",
    "auth/too-many-requests":
      "Too many failed attempts. Please try again later",
    "auth/network-request-failed":
      "Network connection failed. Check your internet connection",
    "auth/user-disabled": "This account has been disabled",
    "auth/operation-not-allowed": "Email/password sign-in is not available",
  };

  return (
    messages[code] || "Unable to complete authentication. Please try again."
  );
}
