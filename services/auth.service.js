import jwt from "jsonwebtoken";

export function loginService(username, password) {
  if (username !== "admin" || password !== "1234") {
    return null;
  }

  const token = jwt.sign(
    { username },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  return token;
}