const authService = require("../services/auth.service");

class AuthController {
    async register(req, res) {
        try {
            await authService.registerService(req, res);
        } catch (err) {
            console.error("Register Controller Error:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    }
    async login(req,res) {
        try {
            await authService.loginService(req, res);
        } catch (err) {
            console.error("Login Controller Error:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    }

}
module.exports = new AuthController();