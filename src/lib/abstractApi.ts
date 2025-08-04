// lib/abstractApi.ts
const EMAIL_API_KEY = process.env.NEXT_PUBLIC_ABSTRACT_EMAIL_API_KEY;
const PHONE_API_KEY = process.env.NEXT_PUBLIC_ABSTRACT_PHONE_API_KEY;

export async function validateEmail(email: string) {
  const res = await fetch(
    `https://emailvalidation.abstractapi.com/v1/?api_key=${EMAIL_API_KEY}&email=${email}`
  );
  const data = await res.json();
    console.log("Email API Response:", data);
  return data.deliverability === "DELIVERABLE";
}

export async function validatePhone(phone: string) {
  const res = await fetch(
    `https://phonevalidation.abstractapi.com/v1/?api_key=${PHONE_API_KEY}&phone=${phone}`
  );
  const data = await res.json();
  return data.valid;
}
