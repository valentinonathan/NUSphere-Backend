# Table Documentation

## Table: categories

### Purpose
This table stores category labels that can be assigned to marketplace listings. It provides a simple reference list that supports the listings domain and helps keep category values consistent.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| id | integer | No | nextval(sequence) | PRIMARY KEY | Surrogate identifier for each category. |
| name | character varying(100) | No | — | UNIQUE, NOT NULL | Category name used to classify listings. |

### Primary Key
- `id` — Serves as the unique identifier for each category record.

### Foreign Keys
- None.

### Indexes
- None.

### Constraints
- PRIMARY KEY on `id`
- UNIQUE on `name`

---

## Table: comments

### Purpose
This table stores comments made on posts. It links user-generated discussion content to both the relevant post and the commenting user.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| id | bigint | No | Generated identity | PRIMARY KEY | Unique identifier for each comment. |
| post_id | bigint | No | — | FOREIGN KEY, NOT NULL | Identifies the post the comment belongs to. |
| user_id | bigint | No | — | FOREIGN KEY, NOT NULL | Identifies the user who authored the comment. |
| content | text | Yes | — | — | The text content of the comment. |

### Primary Key
- `id` — Uniquely identifies each comment record.

### Foreign Keys
- `post_id` → `posts(id)` — Associates the comment with its parent post.
- `user_id` → `users(id)` — Associates the comment with the author.

### Indexes
- `idx_comments_post_id` on `post_id`
- `idx_comments_user_id` on `user_id`

### Constraints
- PRIMARY KEY on `id`
- FOREIGN KEY on `post_id`
- FOREIGN KEY on `user_id`

---

## Table: conversation_members

### Purpose
This table records which users belong to each conversation and their membership role. It supports multi-user conversation membership rather than storing members only as a pair of participants.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| conversation_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY? | Identifies the conversation the membership belongs to. |
| user_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the user who is a member of the conversation. |
| role | text | No | 'member' | CHECK, NOT NULL | Membership role such as member or admin. |
| joined_at | timestamp with time zone | No | now() | NOT NULL | Timestamp when the user joined the conversation. |
| last_read_message_id | bigint | Yes | — | — | Tracks the last message the user has read. |

### Primary Key
- `(conversation_id, user_id)` — Identifies a single membership record for a user in a conversation.

### Foreign Keys
- `user_id` → `users(id)` — Associates the membership row with the user account.

### Indexes
- `idx_conversation_members_user` on `user_id`

### Constraints
- PRIMARY KEY on `(conversation_id, user_id)`
- FOREIGN KEY on `user_id`
- CHECK on `role` values

---

## Table: conversations

### Purpose
This table stores direct conversations between two users. It defines the basic relationship between participants and prevents duplicate one-to-one conversation records.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| id | bigint | No | Generated identity | PRIMARY KEY | Unique identifier for each conversation. |
| user1_id | bigint | No | — | FOREIGN KEY, NOT NULL | One participant in the conversation. |
| user2_id | bigint | No | — | FOREIGN KEY, NOT NULL | The other participant in the conversation. |
| created_at | timestamp with time zone | No | now() | NOT NULL | Timestamp when the conversation was created. |

### Primary Key
- `id` — Uniquely identifies each conversation.

### Foreign Keys
- `user1_id` → `users(id)` — Links the first participant to a user account.
- `user2_id` → `users(id)` — Links the second participant to a user account.

### Indexes
- None.

### Constraints
- PRIMARY KEY on `id`
- UNIQUE on `(user1_id, user2_id)`
- CHECK ensuring `user1_id` and `user2_id` are different

---

## Table: events

### Purpose
This table stores event information created by users. It acts as the main record for an event and holds metadata such as title, description, location, timing, and a public URL.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| id | bigint | No | Generated identity | PRIMARY KEY | Unique identifier for each event. |
| user_id | bigint | No | — | FOREIGN KEY, NOT NULL | Identifies the user who created the event. |
| title | character varying(255) | Yes | — | — | Event title. |
| description | character varying(2000) | Yes | — | — | Event description. |
| location | character varying(255) | Yes | — | — | Event location. |
| start_time | timestamp without time zone | Yes | — | — | Scheduled start time for the event. |
| url | text | No | — | NOT NULL | Link or reference URL for the event. |

### Primary Key
- `id` — Serves as the unique identifier for each event.

### Foreign Keys
- `user_id` → `users(id)` — Associates the event with its creator.

### Indexes
- `idx_events_user_id` on `user_id`

### Constraints
- PRIMARY KEY on `id`
- FOREIGN KEY on `user_id`

---

## Table: events_attendance

### Purpose
This table records which users are attending which events. It is a join table that connects users to events in a many-to-many relationship.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| event_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the event being attended. |
| user_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the attending user. |

### Primary Key
- `(event_id, user_id)` — Identifies a single attendance registration row.

### Foreign Keys
- `event_id` → `events(id)` — Links attendance to a specific event.
- `user_id` → `users(id)` — Links attendance to a specific user.

### Indexes
- None.

### Constraints
- PRIMARY KEY on `(event_id, user_id)`
- UNIQUE on `(event_id, user_id)`
- FOREIGN KEY on `event_id`
- FOREIGN KEY on `user_id`

---

## Table: friend_requests

### Purpose
This table stores potential friendship requests between users. It captures the sender, receiver, and the time the request was created.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| sender_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the user who sent the friend request. |
| receiver_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the user who received the friend request. |
| created_at | timestamp with time zone | No | now() | NOT NULL | Timestamp when the request was created. |

### Primary Key
- `(sender_id, receiver_id)` — Uniquely identifies a specific friend request record.

### Foreign Keys
- `sender_id` → `users(id)` — Associates the request with the sender user.
- `receiver_id` → `users(id)` — Associates the request with the receiving user.

### Indexes
- `idx_friend_requests_receiver_id` on `receiver_id`
- `idx_friend_requests_sender_id` on `sender_id`

### Constraints
- PRIMARY KEY on `(sender_id, receiver_id)`
- FOREIGN KEY on `sender_id`
- FOREIGN KEY on `receiver_id`

---

## Table: friends

### Purpose
This table stores confirmed friendships between users. It uses a constrained pair representation so each friendship is recorded only once in a canonical order.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| user1_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | One side of the friendship pair. |
| user2_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | The other side of the friendship pair. |

### Primary Key
- `(user1_id, user2_id)` — Identifies a friendship row.

### Foreign Keys
- `user1_id` → `users(id)` — Links the first user in the friendship.
- `user2_id` → `users(id)` — Links the second user in the friendship.

### Indexes
- `idx_friends_user2_id` on `user2_id`

### Constraints
- PRIMARY KEY on `(user1_id, user2_id)`
- FOREIGN KEY on `user1_id`
- FOREIGN KEY on `user2_id`
- CHECK ensuring `user1_id < user2_id`

---

## Table: likes

### Purpose
This table records which users have liked which posts. It is a join table that captures the user-post interaction for likes.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| user_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the user who liked the post. |
| post_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the post that was liked. |

### Primary Key
- `(post_id, user_id)` — Represents a single like action for a post by a user.

### Foreign Keys
- `post_id` → `posts(id)` — Links the like to the target post.
- `user_id` → `users(id)` — Links the like to the user account.

### Indexes
- `idx_likes_post_id` on `post_id`
- `idx_likes_user_id` on `user_id`

### Constraints
- PRIMARY KEY on `(post_id, user_id)`
- FOREIGN KEY on `post_id`
- FOREIGN KEY on `user_id`

---

## Table: listings

### Purpose
This table stores marketplace listings offered by sellers. It contains listing metadata and a status field that can be used to track whether an item is available, reserved, sold, or cancelled.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| id | integer | No | nextval(sequence) | PRIMARY KEY | Unique identifier for each listing. |
| seller_id | integer | Yes | — | FOREIGN KEY | Identifies the user selling the item. |
| title | character varying(255) | No | — | NOT NULL | Listing title. |
| description | text | Yes | — | — | Description of the listing. |
| price | numeric(10,2) | Yes | — | — | Price of the listed item. |
| image_url | text | Yes | — | — | URL for an image associated with the listing. |
| created_at | timestamp with time zone | Yes | CURRENT_TIMESTAMP | — | Timestamp when the listing was created. |
| category_id | integer | Yes | — | FOREIGN KEY | Category assigned to the listing. |
| status | character varying(20) | No | 'Available' | CHECK, NOT NULL | Listing availability state. |

### Primary Key
- `id` — Uniquely identifies each listing.

### Foreign Keys
- `seller_id` → `users(id)` — Associates the listing with its seller.
- `category_id` → `categories(id)` — Associates the listing with a category.

### Indexes
- None.

### Constraints
- PRIMARY KEY on `id`
- FOREIGN KEY on `seller_id`
- FOREIGN KEY on `category_id`
- CHECK on `status` values

---

## Table: market_conversations

### Purpose
This table links marketplace conversations to specific listings. It helps model the relationship between a conversation and the listing being discussed within that conversation.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| conversation_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the conversation associated with a listing. |
| listing_id | integer | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the listing discussed in the conversation. |
| created_at | timestamp with time zone | No | now() | NOT NULL | Timestamp when the conversation-listing association was created. |

### Primary Key
- `(conversation_id, listing_id)` — Uniquely identifies the association between a conversation and a listing.

### Foreign Keys
- `conversation_id` → `conversations(id)` — Links the market conversation record to a conversation.
- `listing_id` → `listings(id)` — Links the market conversation record to a listing.

### Indexes
- `unique_listing_buyer` on `(listing_id, conversation_id)`

### Constraints
- PRIMARY KEY on `(conversation_id, listing_id)`
- UNIQUE via `unique_listing_buyer`
- FOREIGN KEY on `conversation_id`
- FOREIGN KEY on `listing_id`

---

## Table: messages

### Purpose
This table stores individual messages sent inside conversations. It contains the message body, sender, and metadata needed to reconstruct conversation history.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| id | bigint | No | Generated identity | PRIMARY KEY | Unique identifier for each message. |
| conversation_id | bigint | No | — | FOREIGN KEY, NOT NULL | Identifies the conversation the message belongs to. |
| sender_id | bigint | No | — | FOREIGN KEY, NOT NULL | Identifies the user who sent the message. |
| content | text | No | — | NOT NULL | The message content. |
| created_at | timestamp with time zone | No | now() | NOT NULL | Timestamp when the message was created. |
| is_system_message | boolean | No | false | NOT NULL | Indicates whether the message is a system-generated message. |

### Primary Key
- `id` — Uniquely identifies each message.

### Foreign Keys
- `conversation_id` → `conversations(id)` — Associates the message with a conversation.
- `sender_id` → `users(id)` — Associates the message with the sending user.

### Indexes
- None.

### Constraints
- PRIMARY KEY on `id`
- FOREIGN KEY on `conversation_id`
- FOREIGN KEY on `sender_id`

---

## Table: modules

### Purpose
This table stores module records that group discussion threads and attendance. It provides a stable identifier and title for each module entry.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| id | bigint | No | Generated identity | PRIMARY KEY | Unique identifier for each module. |
| title | character varying(255) | No | — | UNIQUE, NOT NULL | Module title. |
| atendees | integer | Yes | 0 | — | Number of attendees recorded for the module. |
| banner_url | text | No | — | NOT NULL | URL for a banner image associated with the module. |

### Primary Key
- `id` — Uniquely identifies each module.

### Foreign Keys
- None.

### Indexes
- None.

### Constraints
- PRIMARY KEY on `id`
- UNIQUE on `title`

---

## Table: modules_attendance

### Purpose
This table records which users are attending which modules. It is a many-to-many association table between users and modules.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| user_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the attending user. |
| module_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the module being attended. |

### Primary Key
- `(user_id, module_id)` — Identifies a single attendance registration row.

### Foreign Keys
- `user_id` → `users(id)` — Links attendance to a user.
- `module_id` → `modules(id)` — Links attendance to a module.

### Indexes
- `idx_modules_attendance_modules_id` on `module_id`
- `idx_modules_attendance_user_id` on `user_id`

### Constraints
- PRIMARY KEY on `(user_id, module_id)`
- FOREIGN KEY on `user_id`
- FOREIGN KEY on `module_id`

---

## Table: posts

### Purpose
This table stores posts created by users. It holds a media URL, caption, and counters that appear to track likes and comments attached to the post.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| id | bigint | No | Generated identity | PRIMARY KEY | Unique identifier for each post. |
| user_id | bigint | No | — | FOREIGN KEY, NOT NULL | Identifies the user who created the post. |
| url | text | No | — | NOT NULL | URL for the post content. |
| caption | text | Yes | — | — | Caption text for the post. |
| likes | integer | Yes | 0 | CHECK | Number of likes recorded for the post. |
| comments | integer | Yes | 0 | CHECK | Number of comments recorded for the post. |
| created_at | timestamp with time zone | No | now() | NOT NULL | Timestamp when the post was created. |

### Primary Key
- `id` — Uniquely identifies each post.

### Foreign Keys
- `user_id` → `users(id)` — Associates the post with its author.

### Indexes
- `idx_posts_user_id` on `user_id`

### Constraints
- PRIMARY KEY on `id`
- FOREIGN KEY on `user_id`
- CHECK that `likes` is non-negative
- CHECK that `comments` is non-negative

---

## Table: replies

### Purpose
This table stores replies made within discussion threads. It supports nested replies by allowing a reply to reference another reply, while also relating each reply to a user, module, and thread.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| id | bigint | No | Generated identity | PRIMARY KEY | Unique identifier for each reply. |
| user_id | bigint | No | — | FOREIGN KEY, NOT NULL | Identifies the user who wrote the reply. |
| module_id | bigint | No | — | FOREIGN KEY, NOT NULL | Identifies the module the reply belongs to. |
| thread_id | bigint | No | — | FOREIGN KEY, NOT NULL | Identifies the thread the reply belongs to. |
| parent_reply_id | bigint | Yes | — | FOREIGN KEY | Identifies a parent reply when the reply is nested. |
| body | text | No | — | NOT NULL | Text content of the reply. |
| upvote | integer | Yes | 0 | — | Number of upvotes recorded for the reply. |
| downvote | integer | Yes | 0 | — | Number of downvotes recorded for the reply. |
| created_at | timestamp without time zone | Yes | now() | — | Timestamp when the reply was created. |

### Primary Key
- `id` — Uniquely identifies each reply.

### Foreign Keys
- `user_id` → `users(id)` — Associates the reply with its author.
- `module_id` → `modules(id)` — Associates the reply with a module.
- `thread_id` → `threads(id)` — Associates the reply with a thread.
- `parent_reply_id` → `replies(id)` — Allows the reply to reference a parent reply.

### Indexes
- `idx_replies_module_id` on `module_id`
- `idx_replies_parent_reply_id` on `parent_reply_id`
- `idx_replies_thread_id` on `thread_id`
- `idx_replies_user_id` on `user_id`

### Constraints
- PRIMARY KEY on `id`
- FOREIGN KEY on `user_id`
- FOREIGN KEY on `module_id`
- FOREIGN KEY on `thread_id`
- FOREIGN KEY on `parent_reply_id`

---

## Table: reply_downvote

### Purpose
This table records when a user downvotes a reply. It is a join table that links users to the replies they have downvoted.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| user_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the user who downvoted the reply. |
| reply_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the reply that was downvoted. |

### Primary Key
- `(reply_id, user_id)` — Represents a single downvote registration for a reply by a user.

### Foreign Keys
- `reply_id` → `replies(id)` — Links the downvote to the reply.
- `user_id` → `users(id)` — Links the downvote to the user.

### Indexes
- `idx_reply_downvote_reply_id` on `reply_id`
- `idx_reply_downvote_user_id` on `user_id`

### Constraints
- PRIMARY KEY on `(reply_id, user_id)`
- FOREIGN KEY on `reply_id`
- FOREIGN KEY on `user_id`

---

## Table: reply_upvote

### Purpose
This table records when a user upvotes a reply. It is a join table that links users to the replies they have upvoted.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| user_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the user who upvoted the reply. |
| reply_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the reply that was upvoted. |

### Primary Key
- `(reply_id, user_id)` — Represents a single upvote registration for a reply by a user.

### Foreign Keys
- `reply_id` → `replies(id)` — Links the upvote to the reply.
- `user_id` → `users(id)` — Links the upvote to the user.

### Indexes
- `idx_reply_upvote_reply_id` on `reply_id`
- `idx_reply_upvote_user_id` on `user_id`

### Constraints
- PRIMARY KEY on `(reply_id, user_id)`
- FOREIGN KEY on `reply_id`
- FOREIGN KEY on `user_id`

---

## Table: reservation_requests

### Purpose
This table records buyer requests for a listing and associates those requests with a conversation. It provides a workflow state for marketplace reservation requests.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| id | integer | No | nextval(sequence) | PRIMARY KEY | Unique identifier for each reservation request. |
| listing_id | integer | No | — | FOREIGN KEY, NOT NULL | Identifies the listing being requested. |
| buyer_id | integer | No | — | FOREIGN KEY, NOT NULL | Identifies the buyer making the request. |
| conversation_id | bigint | No | — | FOREIGN KEY, NOT NULL | Identifies the conversation related to the request. |
| status | character varying(20) | No | 'Pending' | CHECK, NOT NULL | Current request status. |
| created_at | timestamp with time zone | No | now() | NOT NULL | Timestamp when the request was created. |

### Primary Key
- `id` — Uniquely identifies each reservation request.

### Foreign Keys
- `listing_id` → `listings(id)` — Associates the request with a listing.
- `buyer_id` → `users(id)` — Associates the request with the buyer.
- `conversation_id` → `conversations(id)` — Associates the request with a conversation.

### Indexes
- None.

### Constraints
- PRIMARY KEY on `id`
- FOREIGN KEY on `listing_id`
- FOREIGN KEY on `buyer_id`
- FOREIGN KEY on `conversation_id`
- CHECK on `status` values

---

## Table: reservations

### Purpose
This table represents active or historical reservations created from reservation requests. It tracks the reservation lifecycle and expiry time for a listing transaction.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| id | integer | No | nextval(sequence) | PRIMARY KEY | Unique identifier for each reservation. |
| request_id | integer | No | — | FOREIGN KEY, NOT NULL | Identifies the reservation request that led to this reservation. |
| listing_id | integer | No | — | FOREIGN KEY, NOT NULL | Identifies the listing reserved. |
| buyer_id | integer | No | — | FOREIGN KEY, NOT NULL | Identifies the buyer who holds the reservation. |
| conversation_id | bigint | No | — | FOREIGN KEY, NOT NULL | Identifies the related conversation. |
| status | character varying(20) | No | 'Active' | CHECK, NOT NULL | Current reservation status. |
| reserved_at | timestamp with time zone | No | now() | NOT NULL | Timestamp when the reservation was created. |
| expires_at | timestamp with time zone | No | — | NOT NULL | Timestamp when the reservation expires. |

### Primary Key
- `id` — Uniquely identifies each reservation.

### Foreign Keys
- `request_id` → `reservation_requests(id)` — Links the reservation to its originating request.
- `listing_id` → `listings(id)` — Links the reservation to a listing.
- `buyer_id` → `users(id)` — Links the reservation to the buyer.
- `conversation_id` → `conversations(id)` — Links the reservation to a conversation.

### Indexes
- None.

### Constraints
- PRIMARY KEY on `id`
- FOREIGN KEY on `request_id`
- FOREIGN KEY on `listing_id`
- FOREIGN KEY on `buyer_id`
- FOREIGN KEY on `conversation_id`
- CHECK on `status` values

---

## Table: test

### Purpose
This table appears to be a minimal placeholder table with no relationships or additional constraints. Its purpose is not defined beyond the schema itself.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| name | character varying(255) | Yes | — | — | A simple character field for test data. |

### Primary Key
- None.

### Foreign Keys
- None.

### Indexes
- None.

### Constraints
- No additional constraints beyond the absence of a primary key.

---

## Table: thread_downvote

### Purpose
This table records when a user downvotes a discussion thread. It is a join table that links users to threads they downvoted.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| user_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the user who downvoted the thread. |
| thread_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the thread that was downvoted. |

### Primary Key
- `(thread_id, user_id)` — Represents a single downvote registration for a thread by a user.

### Foreign Keys
- `thread_id` → `threads(id)` — Links the downvote to the thread.
- `user_id` → `users(id)` — Links the downvote to the user.

### Indexes
- `idx_thread_downvote_thread_id` on `thread_id`
- `idx_thread_downvote_user_id` on `user_id`

### Constraints
- PRIMARY KEY on `(thread_id, user_id)`
- FOREIGN KEY on `thread_id`
- FOREIGN KEY on `user_id`

---

## Table: thread_upvote

### Purpose
This table records when a user upvotes a discussion thread. It is a join table that links users to threads they upvoted.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| user_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the user who upvoted the thread. |
| thread_id | bigint | No | — | PRIMARY KEY, FOREIGN KEY | Identifies the thread that was upvoted. |

### Primary Key
- `(thread_id, user_id)` — Represents a single upvote registration for a thread by a user.

### Foreign Keys
- `thread_id` → `threads(id)` — Links the upvote to the thread.
- `user_id` → `users(id)` — Links the upvote to the user.

### Indexes
- `idx_thread_upvote_thread_id` on `thread_id`
- `idx_thread_upvote_user_id` on `user_id`

### Constraints
- PRIMARY KEY on `(thread_id, user_id)`
- FOREIGN KEY on `thread_id`
- FOREIGN KEY on `user_id`

---

## Table: threads

### Purpose
This table stores discussion threads within modules. It holds the thread content and supporting metadata such as category, week, and vote counters.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| id | bigint | No | Generated identity | PRIMARY KEY | Unique identifier for each thread. |
| user_id | bigint | No | — | FOREIGN KEY, NOT NULL | Identifies the user who created the thread. |
| module_id | bigint | No | — | FOREIGN KEY, NOT NULL | Identifies the module the thread belongs to. |
| title | character varying(255) | No | — | NOT NULL | Thread title. |
| image_url | text | Yes | — | — | Optional URL for an image attached to the thread. |
| body | text | Yes | — | — | Main content body of the thread. |
| upvote | integer | Yes | 0 | — | Number of upvotes recorded for the thread. |
| downvote | integer | Yes | 0 | — | Number of downvotes recorded for the thread. |
| category | character varying(255) | No | — | NOT NULL | Thread category label. |
| week | integer | No | — | NOT NULL | Week marker associated with the thread. |
| created_at | timestamp without time zone | Yes | now() | — | Timestamp when the thread was created. |
| replies | integer | Yes | 0 | — | Number of replies associated with the thread. |

### Primary Key
- `id` — Uniquely identifies each thread.

### Foreign Keys
- `user_id` → `users(id)` — Associates the thread with its author.
- `module_id` → `modules(id)` — Associates the thread with a module.

### Indexes
- `idx_threads_category` on `category`
- `idx_threads_created_at` on `created_at`
- `idx_threads_module_id` on `module_id`
- `idx_threads_user_id` on `user_id`
- `idx_threads_week` on `week`

### Constraints
- PRIMARY KEY on `id`
- FOREIGN KEY on `user_id`
- FOREIGN KEY on `module_id`

---

## Table: users

### Purpose
This table stores core user account information, including profile fields and authentication-related values. It forms the central entity for many of the other tables in the schema.

### Columns
| Column | Data Type | Nullable | Default | Constraints | Description |
| --- | --- | --- | --- | --- | --- |
| id | bigint | No | Generated identity | PRIMARY KEY | Unique identifier for each user. |
| username | character varying(30) | Yes | — | UNIQUE | User login or display name. |
| first_name | character varying(30) | No | — | NOT NULL | User first name. |
| last_name | character varying(30) | Yes | — | — | User last name. |
| password_hash | character varying(255) | No | — | NOT NULL | Hashed password value. |
| nationality | character varying(40) | Yes | — | — | User nationality. |
| year | character varying(40) | Yes | — | — | User academic year or cohort. |
| faculty | character varying(40) | Yes | — | — | User faculty. |
| major | character varying(40) | Yes | — | — | User major. |
| residence | character varying(40) | Yes | — | — | User residence information. |
| bio | text | Yes | — | — | Short biography or description. |
| friends | integer | Yes | 0 | CHECK | Count of friends associated with the user. |
| new_post | integer | Yes | -1 | — | Placeholder field for new post notifications. |
| new_thread | integer | Yes | 0 | — | Placeholder field for new thread notifications. |
| pfp_url | text | Yes | — | — | URL for the user's profile image. |

### Primary Key
- `id` — Uniquely identifies each user.

### Foreign Keys
- None.

### Indexes
- None.

### Constraints
- PRIMARY KEY on `id`
- UNIQUE on `username`
- CHECK that `friends` is non-negative
