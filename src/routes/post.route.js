import express from "express";
const postRouter = express();

import { authenticateRequest, authenticateRequestRead } from "../middleware/auth.middleware.js";
import { getPostsController, getPostByIdController, likePostByIdController, hasLikedController, createPostController, feedRequestController } from "../controllers/post.controller.js";
import { likePostValidator, createPostValidator, upload, feedRequestValidator } from "../middleware/post.middleware.js";
postRouter.post("/", authenticateRequest, upload.single("image"), createPostValidator, createPostController);
postRouter.get("/feed", authenticateRequestRead, feedRequestValidator, feedRequestController);
postRouter.get("/username/:username", authenticateRequestRead, getPostsController);
postRouter.get("/id/:userId", authenticateRequestRead, getPostsController);
postRouter.get("/:postId", authenticateRequestRead, getPostByIdController);
postRouter.post("/:postId/likes", authenticateRequest, likePostValidator, likePostByIdController);
postRouter.get("/:postId/likes", authenticateRequestRead, hasLikedController);

export { postRouter }
// {
//   "url": "https://example.com/image.jpg",
//   "caption": "This is an optional caption"
// }

// {
//   "message": "Post created successfully",
//   "postId": 123,
//   "post": {
//     "id": 123,
//     "user_id": 456,
//     "url": "https://example.com/image.jpg",
//     "caption": "This is an optional caption",
//     "created_at": "2026-06-20T10:30:45.123Z"
//   }
// }
