
// import express from "express";

// import { authController,registerUserController } from "../controllers/authController.js";
// import { verifyToken } from "../middlewares/authMiddleware.js";

// const router = express.Router();

// // Owner registration
// router.post(
//   "/register-owner",
//   authController.registerOwnerController
// );

// // Login
// router.post(
//   "/login",
//   authController.loginController
// );

// // Forgot password - send OTP
// router.post(
//   "/forgot-password",
//   authController.forgotPasswordController
// );

// // Verify OTP
// router.post(
//   "/verify-otp",
//   authController.verifyOtpController
// );

// // Reset password
// router.post(
//   "/reset-password",
//   authController.resetPasswordController
// );

// // Get profile
// router.get(
//   "/profile",
//   verifyToken,
//   authController.getUserProfileController
// );

// export default router;



import express from "express";

import {
  registerOwnerController,
  registerUserController,
  loginController,
  forgotPasswordController,
  verifyOtpController,
  resetPasswordController,
  getUserProfileController,
} from "../controllers/authController.js";

import { verifyToken,authorizeRole } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Owner registration
router.post(
  "/register-owner",
  registerOwnerController
);

// Student / Parent / Faculty registration
router.post(
  "/register-user",
  verifyToken,
  authorizeRole("owner"),
  registerUserController
);

// Login
router.post(
  "/login",
  loginController
);

// Forgot password - send OTP
router.post(
  "/forgot-password",
  forgotPasswordController
);

// Verify OTP
router.post(
  "/verify-otp",
  verifyOtpController
);

// Reset password
router.post(
  "/reset-password",
  resetPasswordController
);

// Get profile
router.get(
  "/profile",
  verifyToken,
  getUserProfileController
);

export default router;
