# Communities Module Design Document

## 1. User Stories

1. As a user, I want to view all available communities so that I can discover groups that interest me.
2. As a user, I want to search communities by name so that I can find specific communities easily.
3. As a user, I want to view a community's details so that I can understand its purpose.
4. As a user, I want to create a community so that people with similar interests can connect.
5. As a community owner, I want to manage my community so that it remains organized.
6. As a community member, I want to participate in communities so that I can share knowledge and interact with others.

## 2. Roles

### Platform-Level Roles

- Platform Admin: Manages the overall platform, users, and communities.
- Platform User: Can discover, search, view, and create communities.

### Community-Level Roles

- Owner: Creates and manages a community and controls its settings.
- Moderator: Helps manage community activities and maintain community guidelines.
- Member: Participates in community activities and discussions.

## 3. Entities

### 1. User
- id: string
- name: string
- email: string
- createdAt: Date

### 2. Community
- id: string
- name: string
- description: string
- type: string
- createdAt: Date

### 3. Membership
- id: string
- userId: string
- communityId: string
- role: string
- joinedAt: Date

### 4. Post
- id: string
- userId: string
- communityId: string
- content: string
- createdAt: Date

### 5. Comment
- id: string
- postId: string
- userId: string
- content: string
- createdAt: Date

## 4. API

Base URL: `/api`

| Method | Endpoint | Description | Success Response |
|---|---|---|---|
| GET | /api/communities | Retrieve all communities | 200 OK |
| GET | /api/communities?search=technology | Search communities by name | 200 OK |
| GET | /api/communities/:id | Retrieve a community by ID | 200 OK |
| POST | /api/communities | Create a new community | 201 Created |

### Error Responses

- 400 Bad Request: Invalid community information.
- 404 Not Found: Community with the requested ID does not exist.

### Data Storage

The Communities Module initially stores community data in an in-memory array inside the CommunitiesService.

Data will be lost when the server restarts. In the future, MongoDB will replace the in-memory storage without requiring changes to the controller.
