const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactMessage(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return "Please provide a valid contact message.";
  }

  const { name, email, subject, message } = input;
  if (
    typeof name !== "string" ||
    name.trim().length < 2 ||
    name.trim().length > 100
  ) {
    return "Name must be between 2 and 100 characters.";
  }
  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !EMAIL_PATTERN.test(email.trim())
  ) {
    return "Please enter a valid email address.";
  }
  if (
    typeof subject !== "string" ||
    subject.trim().length < 3 ||
    subject.trim().length > 150
  ) {
    return "Subject must be between 3 and 150 characters.";
  }
  if (
    typeof message !== "string" ||
    message.trim().length < 10 ||
    message.trim().length > 5000
  ) {
    return "Message must be between 10 and 5,000 characters.";
  }

  return null;
}
