import express from "express";
import { authenticateRequest, authenticateRequestRead } from "../middleware/auth.middleware.js";
import { createEventInputValidation } from "../middleware/event.middleware.js";
import { getEventController, createEventController, getIndividualEventController } from "../controllers/event.controller.js";
import { upload } from "../middleware/post.middleware.js";

const eventRouter = express.Router();

eventRouter.post("", authenticateRequest, upload.single("image"), createEventInputValidation, createEventController)
eventRouter.get("", authenticateRequestRead, getEventController)
eventRouter.get("/:id", authenticateRequestRead, getIndividualEventController)




export { eventRouter }