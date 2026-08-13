# NUSphere Backend

## Folder structure

```text
src/
  app.js                 # Express app setup and route mounting
  server.js              # Application entry point
  controllers/           # Request handlers for each feature
  middleware/            # Validation and auth middleware
  routes/                # API route definitions
  services/              # Business logic for each feature
  db/                    # Database connection setup
  utils/                 # Shared helper functions
  socket/                # Socket.IO-related code
tests/                   # Test files and test helpers
```

## API documentation

All protected endpoints require a valid authentication token in the request cookie unless noted otherwise.

### Authentication
- POST /auth/login: Log in a user with a username and password.
- POST /auth/signup/create-account: Create a new account.
- POST /auth/signup/edit-account-details: Save additional profile details for the authenticated user.

### Users
- GET /users/username/:username: Get a user profile by username.
- GET /users/id/:userId: Get a user profile by user ID.
- GET /users: Search or query users.

### Posts
- POST /posts: Create a new post with an image and optional caption.
- GET /posts/feed: Get the feed of posts for the authenticated user.
- GET /posts/username/:username: Get posts created by a specific username.
- GET /posts/id/:userId: Get posts created by a specific user ID.
- GET /posts/:postId: Get details for one post.
- POST /posts/:postId/likes: Like a post.
- GET /posts/:postId/likes: Check whether the current user liked a post.

### Comments
- GET /comments/:postId: Get comments for a specific post.
- POST /comments/:postId: Add a comment to a post.

### Events
- POST /events: Create a new event with image and event details.
- GET /events: Get a list of events.
- GET /events/:id: Get details for one event.

### Event attendance
- GET /events/:id/attendance: Get attendance info for an event.
- POST /events/:id/attendance: Register the current user for an event.
- DELETE /events/:id/attendance: Remove the current user from an event.

### Friend requests
- GET /friend-requests: Get incoming friend requests.
- DELETE /friend-requests/:senderId: Reject or remove a friend request.
- POST /friend-requests/:receiverId: Send, accept, or manage a friend request.
- GET /friend-requests/:receiverId: Check the current friend request status with a user.

### Conversations
- POST /conversations: Create or retrieve a conversation between users.

### Modules
- GET /modules/my: Get modules for the current user.
- GET /modules/feed: Get module feed content.
- GET /modules/:moduleCode: Get module information.
- GET /modules/:moduleCode/threads: Get discussion threads for a module.
- POST /modules/:moduleCode/threads: Create a thread in a module.
- POST /modules/:moduleCode/threads/:threadId/replies: Add a reply to a thread.
- GET /modules/:moduleCode/threads/:threadId/replies: Get replies for a thread.
- POST /modules/:moduleCode/threads/:threadId/upvote: Upvote a thread.
- POST /modules/:moduleCode/threads/:threadId/downvote: Downvote a thread.
- DELETE /modules/:moduleCode/threads/:threadId/upvote: Remove an upvote.
- DELETE /modules/:moduleCode/threads/:threadId/downvote: Remove a downvote.
- POST /modules/:moduleCode/threads/:threadId/replies/:replyId/upvote: Upvote a reply.
- DELETE /modules/:moduleCode/threads/:threadId/replies/:replyId/upvote: Remove a reply upvote.
- POST /modules/:moduleCode/threads/:threadId/replies/:replyId/downvote: Downvote a reply.
- DELETE /modules/:moduleCode/threads/:threadId/replies/:replyId/downvote: Remove a reply downvote.
- POST /modules/:moduleCode/attendance: Mark attendance for a module.
- GET /modules/:moduleCode/attendance: Get attendance for a module.
- DELETE /modules/:moduleCode/attendance: Remove attendance for a module.
