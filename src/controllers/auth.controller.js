import { signupService, loginService } from "../services/auth.service.js";

export const signup = async (req, res) => {
  try {
    const { token, user } = await signupService(req.body);
    res.json({ token, user });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const login = async (req, res) => {
  try {
    const { token, user } = await loginService(req.body);
    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        organisationId: user.organisation.id,
      },
    });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};
