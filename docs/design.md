# Communities Feature — Design

## Overview

The Communities feature lets people discover and create groups around shared interests or needs. The first implementation uses a NestJS REST API and an in-memory store so the endpoints can be exercised before a database is selected. Data is reset when the server restarts.

## Roles

### Application-level roles
- **Guest:** an unauthenticated visitor who can browse communities.
- **Registered user:** an authenticated person who can create communities and participate in them.
- **Platform administrator:** manages platform-wide safety, access and community records.

### Community-level roles
- **Owner:** creates a community and manages its settings and membership.
- **Moderator:** helps enforce community rules and reviews member contributions.
- **Member:** joins a community and participates in its activities.

## User stories

1. As a guest, I want to browse all communities so that I can discover groups relevant to me.
2. As a guest, I want to search communities by name so that I can find a particular group quickly.
3. As a registered user, I want to create a community with a name, description and type so that people can gather around a shared purpose.
4. As a registered user, I want to view a community by its ID so that I can read its details.
5. As a member, I want to join a public community so that I can participate in its discussions and activities.
6. As a member, I want to leave a community so that I can stop receiving its updates.
7. As a community owner, I want to appoint moderators so that the community can be managed responsibly.
8. As a moderator, I want to review reported content so that community rules are upheld.
9. As a platform administrator, I want to manage community records so that the platform remains safe and organised.

## Core entities

| Entity | Fields |
|---|---|
| User | `id` (UUID), `name` (string), `email` (string, unique), `passwordHash` (string), `createdAt` (ISO date-time) |
| Community | `id` (UUID), `name` (string), `description` (string), `type` (string), `createdAt` (ISO date-time), `ownerId` (UUID) |
| Membership | `id` (UUID), `userId` (UUID), `communityId` (UUID), `role` (owner/moderator/member), `joinedAt` (ISO date-time), `status` (active/pending/left) |
| Post | `id` (UUID), `communityId` (UUID), `authorId` (UUID), `body` (string), `createdAt` (ISO date-time), `updatedAt` (ISO date-time) |
| Comment | `id` (UUID), `postId` (UUID), `authorId` (UUID), `body` (string), `createdAt` (ISO date-time), `updatedAt` (ISO date-time) |

## API endpoints

All routes are prefixed with `/api`.

| Method | Endpoint | Purpose | Success response |
|---|---|---|---|
| GET | `/api/communities` | List all communities; optional `?name=` substring search | `200 OK`, array of Community |
| GET | `/api/communities/:id` | Retrieve one community | `200 OK`, Community; `404 Not Found` if absent |
| POST | `/api/communities` | Create a community | `201 Created`, created Community |

### Create community request

```json
{
  "name": "Book Club",
  "description": "A community for readers",
  "type": "interest"
}
```

### Community response shape

```json
{
  "id": "generated-uuid",
  "name": "Book Club",
  "description": "A community for readers",
  "type": "interest",
  "createdAt": "2026-12-07T09:00:00.000Z"
}
```

## Implementation notes and next steps

- The current service stores records in memory; replace it with a database-backed repository for persistence.
- Add request validation, authentication and authorization before production use.
- Enforce community-level permissions for owner and moderator actions as those endpoints are introduced.
- Add pagination and sorting to the collection endpoint as the number of communities grows.
