import express from "express";
const userRouter = express.Router();

import { authenticateRequest, authenticateRequestRead } from "../middleware/auth.middleware.js";
import { getUserDetailsController, getUserWithQueryController } from "../controllers/user.controller.js";
import { queryValidatorUser } from "../middleware/user.middleware.js";
userRouter.get("/username/:username", authenticateRequestRead, getUserDetailsController);
userRouter.get("/id/:userId", authenticateRequestRead, getUserDetailsController);
userRouter.get("/", authenticateRequestRead, queryValidatorUser, getUserWithQueryController);

export { userRouter };