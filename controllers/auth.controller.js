import { loginService } from "../services/auth.service.js";

export function login(req, res) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      error: "Usuario y contraseña son obligatorios"
    });
  }

  const token = loginService(username, password);

  if (!token) {
    return res.status(401).json({
      error: "Credenciales inválidas"
    });
  }

  res.status(200).json({
    message: "Login correcto",
    token
  });
}