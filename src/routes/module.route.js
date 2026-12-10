import express from "express"
const moduleRouter = express();

import { authenticateRequest, authenticateRequestRead } from "../middleware/auth.middleware.js"
import { createThreadsController, deleteAttendanceController, deleteReplyDownvoteController, deleteReplyUpvoteController, deleteThreadDownvoteController, deleteThreadUpvoteController, getAttendanceController, getFeedModuleController, getModuleController, getModuleThreadsController, getMyModuleController, getThreadRepliesController, postAttendanceController, postReplyDownvoteController, postReplyUpvoteController, postThreadDownvoteController, postThreadRepliesController, postThreadUpvoteController } from "../controllers/module.controller.js"
import { createThreadsValidator, getModuleThreadsValidator, getModuleValidator, getThreadRepliesValidator, postAttendanceValidator, postReplyUpvoteValidator, postThreadRepliesValidator, threadVoteValidator, upload } from "../middleware/module.middleware.js";

moduleRouter.get("/my", authenticateRequestRead, getMyModuleController);
moduleRouter.get("/feed", authenticateRequestRead, getFeedModuleController);
moduleRouter.get("/:moduleCode", authenticateRequestRead, getModuleValidator, getModuleController);

moduleRouter.get("/:moduleCode/threads", authenticateRequestRead, getModuleThreadsValidator, getModuleThreadsController);
moduleRouter.post("/:moduleCode/threads", authenticateRequest, upload.single("image"), createThreadsValidator, createThreadsController);
moduleRouter.post("/:moduleCode/threads/:threadId/replies", authenticateRequest, postThreadRepliesValidator, postThreadRepliesController);
moduleRouter.get("/:moduleCode/threads/:threadId/replies", authenticateRequestRead, getThreadRepliesValidator, getThreadRepliesController);

moduleRouter.post("/:moduleCode/threads/:threadId/upvote", authenticateRequest, threadVoteValidator, postThreadUpvoteController);
moduleRouter.post("/:moduleCode/threads/:threadId/downvote", authenticateRequest, threadVoteValidator, postThreadDownvoteController);
moduleRouter.delete("/:moduleCode/threads/:threadId/upvote", authenticateRequest, threadVoteValidator, deleteThreadUpvoteController);
moduleRouter.delete("/:moduleCode/threads/:threadId/downvote", authenticateRequest, threadVoteValidator, deleteThreadDownvoteController);

moduleRouter.post("/:moduleCode/threads/:threadId/replies/:replyId/upvote", authenticateRequest, postReplyUpvoteValidator, postReplyUpvoteController);
moduleRouter.delete("/:moduleCode/threads/:threadId/replies/:replyId/upvote", authenticateRequest, postReplyUpvoteValidator, deleteReplyUpvoteController);
moduleRouter.post("/:moduleCode/threads/:threadId/replies/:replyId/downvote", authenticateRequest, postReplyUpvoteValidator, postReplyDownvoteController);
moduleRouter.delete("/:moduleCode/threads/:threadId/replies/:replyId/downvote", authenticateRequest, postReplyUpvoteValidator, deleteReplyDownvoteController);

moduleRouter.post("/:moduleCode/attendance", authenticateRequest, postAttendanceValidator, postAttendanceController);
moduleRouter.get("/:moduleCode/attendance", authenticateRequestRead, postAttendanceValidator, getAttendanceController);
moduleRouter.delete("/:moduleCode/attendance", authenticateRequest, postAttendanceValidator, deleteAttendanceController);

export { moduleRouter }