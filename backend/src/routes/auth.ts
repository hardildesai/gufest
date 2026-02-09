import { Router, Request, Response } from "express";
import { AuthService } from "../services/authService";
import { TokenService } from "../services/tokenService";
import { ApiResponse, AuthRequest } from "../types/index";

const router = Router();

interface LoginRequest extends Request {
  body: AuthRequest;
}

router.post("/login", async (req: LoginRequest, res: Response) => {
  try {
    const { username, password } = req.body;

    // Validation
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required",
        errors: {
          username: !username ? "Username is required" : "",
          password: !password ? "Password is required" : "",
        },
      } as ApiResponse<null>);
    }

    if (username.length < 3 || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials format",
      } as ApiResponse<null>);
    }

    // Validate credentials
    const isValid = await AuthService.validateCredentials(username, password);

    if (!isValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password",
      } as ApiResponse<null>);
    }

    // Get admin details
    const admin = await AuthService.getAdmin(username);

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin user not found",
      } as ApiResponse<null>);
    }

    // Generate tokens
    const accessToken = TokenService.generateAccessToken({
      adminId: admin.id,
      username: admin.username,
    });

    const refreshToken = TokenService.generateRefreshToken({
      adminId: admin.id,
      username: admin.username,
    });

    // Set secure cookie
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    });

    console.log(`✓ Admin login successful: ${username}`);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        accessToken,
        refreshToken,
        admin: {
          id: admin.id,
          username: admin.username,
          email: admin.email,
          name: admin.name,
          role: admin.role,
        },
      },
    } as ApiResponse<any>);
  } catch (error) {
    console.error("❌ Login error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as ApiResponse<null>);
  }
});

router.post("/logout", (req: Request, res: Response) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");

  console.log("✓ Admin logout successful");

  return res.status(200).json({
    success: true,
    message: "Logout successful",
  } as ApiResponse<null>);
});

// Refresh token endpoint
router.post("/refresh", (req: Request, res: Response) => {
  try {
    const refreshToken = req.cookies.refreshToken || req.body.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: "Refresh token required",
      } as ApiResponse<null>);
    }

    const decoded = TokenService.verifyRefreshToken(refreshToken);

    const newAccessToken = TokenService.generateAccessToken({
      adminId: decoded.adminId,
      username: decoded.username,
    });

    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Token refreshed",
      data: { accessToken: newAccessToken },
    } as ApiResponse<any>);
  } catch (error) {
    console.error("❌ Token refresh error:", error);
    return res.status(401).json({
      success: false,
      message: "Invalid refresh token",
    } as ApiResponse<null>);
  }
});

export default router;