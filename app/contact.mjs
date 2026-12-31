export const limits = { name: 90, email: 254, message: 2500, minMessage: 10 };

// Keep the same field rules on both sides. Only these three values leave the server.
export function validateContact(input) {
  const clean = key => typeof input?.[key] === "string" ? input[key].trim() : "";
  const name = clean("name");
  const email = clean("email");
  const message = clean("message");
  const invalid = [];
  if (!name || name.length > limits.name || /[\p{Cc}<>]/u.test(name)) invalid.push("name");
  if (email.length > limits.email || email.includes("..") || /(^\.|\.@|@\.|\.$)/.test(email) ||
       !/^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/u.test(email)
      || /\p{Cc}/u.test(email)) invalid.push("email");
  if (message.length < limits.minMessage || message.length > limits.message ||
      /\p{Cc}/u.test(message.replace(/[\t\n\r]/g, ""))) invalid.push("message");
  return { invalid, fields: { name, email, message } };
}
