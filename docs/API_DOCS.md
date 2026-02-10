# Gridiron Legacy API Documentation

## Base URL
```
Development: http://localhost:3001/api
Production: https://api.gridironlegacy.com/api (TBD)
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Endpoints

### Authentication

#### POST `/auth/register`
Register a new user account.

**Request Body:**
```json
{
  "email": "player@example.com",
  "password": "securePassword123",
  "username": "GridironPro"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "user-uuid",
      "email": "player@example.com",
      "username": "GridironPro"
    },
    "token": "jwt-token-here"
  }
}
```

#### POST `/auth/login`
Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "player@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "user-uuid",
      "email": "player@example.com"
    },
    "token": "jwt-token-here"
  }
}
```

---

### Players

#### GET `/players/:id`
Get player data by ID. **[Protected]**

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "player-uuid",
    "firstName": "Michael",
    "lastName": "Jordan",
    "position": "QB",
    "age": 22,
    "overallRating": 78,
    "attributes": {
      "speed": 85,
      "throwPower": 88,
      "awareness": 75
    },
    "stats": {
      "passingYards": 3245,
      "passingTDs": 28,
      "interceptions": 9
    }
  }
}
```

#### PATCH `/players/:id/attributes`
Update player attributes. **[Protected]**

**Request Body:**
```json
{
  "speed": 86,
  "strength": 75
}
```

#### PATCH `/players/:id/stats`
Update player statistics. **[Protected]**

**Request Body:**
```json
{
  "passingYards": 312,
  "passingTDs": 3,
  "gamesPlayed": 1
}
```

---

### Career

#### GET `/career/:playerId`
Get complete career history. **[Protected]**

**Response:**
```json
{
  "success": true,
  "data": {
    "playerId": "player-uuid",
    "currentYear": 5,
    "seasonHistory": [
      {
        "year": 1,
        "team": "Dallas Cowboys",
        "stats": { "passingYards": 3245 }
      }
    ],
    "achievements": [
      {
        "id": "first_td",
        "name": "First Blood",
        "rarity": "common"
      }
    ],
    "legacyScore": 45
  }
}
```

#### POST `/career/:playerId/seasons`
Add season statistics. **[Protected]**

**Request Body:**
```json
{
  "year": 2,
  "age": 23,
  "team": "Dallas Cowboys",
  "league": "nfl",
  "gamesPlayed": 17,
  "stats": {
    "passingYards": 4127,
    "passingTDs": 32,
    "interceptions": 11
  }
}
```

#### POST `/career/:playerId/achievements`
Unlock an achievement. **[Protected]**

**Request Body:**
```json
{
  "id": "pro_bowl_first",
  "name": "Pro Bowl Selection",
  "rarity": "rare",
  "seasonYear": 2
}
```

#### GET `/career/leaderboards/:category`
Get leaderboard rankings. **[Public]**

**Parameters:**
- `category`: `passing_yards` | `touchdowns` | `legacy_score` | etc.

**Response:**
```json
{
  "success": true,
  "data": {
    "category": "passing_yards",
    "leaders": [
      {
        "rank": 1,
        "playerName": "Tom Brady Legacy",
        "value": 89214,
        "yearsPlayed": 22
      }
    ]
  }
}
```

---

### Save Data

#### GET `/saves`
Get all saves for authenticated user. **[Protected]**

**Response:**
```json
{
  "success": true,
  "data": {
    "saves": [
      {
        "id": "save-uuid",
        "playerName": "Michael Jordan",
        "position": "QB",
        "team": "Dallas Cowboys",
        "yearInCareer": 5,
        "overallRating": 85,
        "lastPlayed": "2026-02-10T15:30:00.000Z"
      }
    ]
  }
}
```

#### GET `/saves/:saveId`
Get specific save data. **[Protected]**

#### POST `/saves`
Create new save. **[Protected]**

**Request Body:**
```json
{
  "playerData": { /* complete player state */ },
  "careerData": { /* complete career state */ },
  "gameData": { /* game settings and meta */ }
}
```

#### PUT `/saves/:saveId`
Update existing save. **[Protected]**

#### DELETE `/saves/:saveId`
Delete a save. **[Protected]**

---

## Error Responses

All endpoints return errors in this format:

```json
{
  "success": false,
  "error": "Error message here"
}
```

### Common Status Codes
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation error)
- `401`: Unauthorized (invalid/missing token)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found
- `500`: Internal Server Error

---

## Rate Limiting

- **Anonymous**: 100 requests per 15 minutes
- **Authenticated**: 1000 requests per 15 minutes
- **Save operations**: 50 per hour

---

## Webhooks (Future)

Planned webhook events:
- `achievement.unlocked`
- `career.milestone`
- `player.retired`
- `hall_of_fame.inducted`

---

## SDK/Client Libraries (Planned)

- JavaScript/TypeScript
- Python
- Swift (iOS)
- Kotlin (Android)

---

*API Version: 0.1.0*
*Last Updated: 2026-02-10*
