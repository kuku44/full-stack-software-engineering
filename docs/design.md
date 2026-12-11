# Community Core - Design

## User Stories

1. As a resident, I want to join my estate's community so that I can connect with my neighbours.
2. As a student, I want to join my school's community so that I can share information with other students.
3. As a user, I want to discover available communities so that I can find groups that match my interests.
4. As a user, I want to search communities by name so that I can find a specific community easily.
5. As a community owner, I want to create a community so that people with shared interests can connect.
6. As a community member, I want to participate in discussions so that I can exchange ideas and information.
7. As a moderator, I want to manage community activities so that members follow community guidelines.

## Roles

| Level | Role | Can do |
|---|---|---|
| Platform | Platform Admin | Manage users, communities, and platform settings |
| Platform | Platform User | Discover, search, view, and create communities |
| Community | Owner | Manage community settings and members |
| Community | Moderator | Moderate discussions and maintain community guidelines |
| Community | Member | View and participate in community discussions |

## Entities

### User
- id: string
- email: string
- passwordHash: string
- displayName: string
- role: string
- profile:
  - bio: string
  - location: string
  - skills: string[]
- createdAt: Date

### Community
- id: string
- name: string
- description: string
- type: CommunityType
- createdAt: Date

### Membership
- id: string
- userId: string
- communityId: string
- role: string
- joinedAt: Date

### Post
- id: string
- userId: string
- communityId: string
- content: string
- createdAt: Date

### Comment
- id: string
- postId: string
- userId: string
- content: string
- createdAt: Date

## API

Base URL: `/api`

| Method | URL | Purpose | Who can call it? |
|---|---|---|---|
| GET | /api/communities | Retrieve all communities | Platform User |
| GET | /api/communities?search=umoja | Search communities by name | Platform User |
| GET | /api/communities/:id | Retrieve one community | Platform User |
| POST | /api/communities | Create a community | Platform User |

### Response Codes

- 200 OK: Successful GET request.
- 201 Created: Community successfully created.
- 400 Bad Request: Invalid community information.
- 404 Not Found: Community does not exist.

### Data Storage

Community records are stored in an in-memory array inside CommunitiesService.

Data will be lost when the server restarts. A database can replace the in-memory storage in a future version.
