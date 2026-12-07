# Community Core - Design

## Overview

Community Core allows residents and other groups to create and participate in communities. The first version uses a NestJS REST API and in-memory storage so that the core endpoints can be tested before a database and authentication system are added. Data is temporary and resets when the server restarts.

## User Stories

- As a resident, I want to join my estate's community, so that I can connect with neighbours, share useful information and take part in local activities.
- As a resident, I want to search for communities by name, so that I can find my estate, school or cooperative.
- As a resident, I want to view community details, so that I can understand its purpose before joining.
- As a registered user, I want to create a community, so that people with a shared interest or location can connect.
- As a community owner, I want to manage members and moderators, so that the community remains organised and safe.
- As a moderator, I want to review reported content, so that community guidelines are followed.
- As a platform administrator, I want to manage community records, so that the platform remains reliable and safe.

## Roles

| Level | Role | Can do |
|---|---|---|
| Platform | Guest | Browse and search public communities |
| Platform | Registered user | Create communities and participate in communities |
| Platform | Platform administrator | Manage platform users and community records |
| Community | Owner | Update community details, manage membership and appoint moderators |
| Community | Moderator | Help enforce rules and review reported content |
| Community | Member | View community content and participate in activities |

> Note: Authentication and role-based authorization are planned work. The current Week 1 API endpoints are publicly accessible and do not yet enforce these permissions.

## Entities

### User

- `id`: unique identifier
- `email`: unique email address
- `passwordHash`: securely hashed password (never store a plain-text password)
- `displayName`: name shown to other users
- `role`: platform role
- `profile`: object containing:
  - `bio`: short description
  - `location`: user's town, estate or area
  - `skills[]`: list of skills

### Community

- `id`: unique identifier
- `name`: community name
- `description`: purpose and details
- `type`: `estate`, `school`, `cooperative` or `other`
- `createdAt`: date and time of creation
- `ownerId`: identifier of the user who owns the community

### Membership

- `id`, `userId`, `communityId`
- `role`: owner, moderator or member
- `joinedAt`: date and time the user joined
- `status`: active, pending or left

### Post and Comment

- A Post belongs to a Community and records its author, body and timestamps.
- A Comment belongs to a Post and records its author, body and creation time.

## API

All endpoints use the global `/api` prefix.

| Method | URL | Purpose | Who can call it |
|---|---|---|---|
| GET | `/api/communities` | List all communities | Guest or registered user |
| GET | `/api/communities?search=umoja` | Search community names | Guest or registered user |
| GET | `/api/communities/:id` | Get one community; returns 404 if it does not exist | Guest or registered user |
| POST | `/api/communities` | Create a community | Intended for registered users; currently unauthenticated in this first version |

### Example create request

```json
{
  "name": "Umoja Residents",
  "description": "Umoja estate, Nairobi",
  "type": "estate"
}
```

A successful POST returns `201 Created`. Successful GET requests return `200 OK`. A request for an unknown community ID returns `404 Not Found`.

## Implementation Notes and Next Steps

- The current service uses an in-memory store; records are lost when the server restarts.
- Add DTO validation, authentication and authorization before production use.
- Connect the entities to a database for persistent storage.
- Add membership, posts and comments endpoints in later development stages.
