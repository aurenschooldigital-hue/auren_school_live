import express from "express";
import * as contactController from "../controllers/contactController.js";
import {
  verifyToken,
  authorizeRole,
} from "../middlewares/authMiddleware.js";

const router = express.Router();

// ------------------------------------------
// CREATE CONTACT ENQUIRY (PUBLIC)
// ------------------------------------------
router.post("/create", contactController.createContactController);

// ------------------------------------------
// GET ALL CONTACT ENQUIRIES
// ------------------------------------------
router.get("/view-all", contactController.getAllContactsController);

// ------------------------------------------
// GET CONTACT ENQUIRY BY ID
// ------------------------------------------
router.get("/view-one/:id", contactController.getContactByIdController);

// ------------------------------------------
// UPDATE CONTACT ENQUIRY
// ------------------------------------------
router.put("/update/:id", verifyToken, authorizeRole("owner"), contactController.updateContactController);

// ------------------------------------------
// UPDATE CONTACT STATUS
// ------------------------------------------
router.patch(
  "/status/:id",
  verifyToken,
  authorizeRole("owner"),
  contactController.updateContactStatusController
);

// ------------------------------------------
// DELETE CONTACT ENQUIRY (PERMANENT)
// ------------------------------------------
router.delete("/delete/:id", verifyToken, authorizeRole("owner"), contactController.deleteContactController);

export default router;