# User API Documentation

## Register User
`POST /users/register`

Creates a new user account in the system.

### Request Body
```json
{
    "fullname": {
        "firstname": "John",
        "lastname": "Doe"
    },
    "email": "john.doe@example.com",
    "password": "password123"
}
```

### Required Fields
- `fullname.firstname`: String (minimum 3 characters)
- `email`: Valid email address
- `password`: String (minimum 6 characters)

### Validation Rules
- First name must be at least 3 characters long
- Email must be a valid email format
- Password must be at least 6 characters long

### Response

#### Success Response
- **Status Code**: 201 Created
- **Response Body**:
```json
{
    "message": "User created successfully",
    "user": {
        "fullname": {
            "firstname": "John",
            "lastname": "Doe"
        },
        "email": "john.doe@example.com",
        "_id": "user_id"
    },
    "token": "jwt_token"
}
```

#### Error Responses

##### Validation Error
- **Status Code**: 400 Bad Request
- **Response Body**:
```json
{
    "errors": [
        {
            "msg": "Invalid Email",
            "param": "email",
            "location": "body"
        }
    ]
}
```

##### Server Error
- **Status Code**: 500 Internal Server Error
- **Response Body**: Error message from the server

### Notes
- The password is automatically hashed before being stored in the database
- The response includes a JWT token that can be used for authentication
- The password field is not returned in the response for security reasons 

## Login User
`POST /users/login`

Authenticates a user and returns a JWT token for subsequent authenticated requests.

### Request Body
```json
{
    "email": "john.doe@example.com",
    "password": "password123"
}
```

### Required Fields
- `email`: Valid email address
- `password`: String (minimum 6 characters)

### Validation Rules
- Email must be a valid email format
- Password must be at least 6 characters long

### Response

#### Success Response
- **Status Code**: 200 OK
- **Response Body**:
```json
{
    "message": "User logged in successfully",
    "user": {
        "fullname": {
            "firstname": "John",
            "lastname": "Doe"
        },
        "email": "john.doe@example.com",
        "_id": "user_id"
    },
    "token": "jwt_token"
}
```

#### Error Responses

##### Validation Error
- **Status Code**: 400 Bad Request
- **Response Body**:
```json
{
    "errors": [
        {
            "msg": "Invalid Email",
            "param": "email",
            "location": "body"
        }
    ]
}
```

##### Authentication Error
- **Status Code**: 401 Unauthorized
- **Response Body**:
```json
{
    "message": "Invalid email or password"
}
```

##### Server Error
- **Status Code**: 500 Internal Server Error
- **Response Body**: Error message from the server

### Notes
- The endpoint validates both email and password
- A JWT token is returned upon successful authentication
- The password field is not returned in the response for security reasons 

## Get User Profile
`GET /users/profile`

Retrieves the authenticated user's profile information.

### Authentication
- Requires valid JWT token in Authorization header or cookie
- Token format: `Bearer <token>` or cookie named `token`

### Response

#### Success Response
- **Status Code**: 200 OK
- **Response Body**:
```json
{
    "message": "User profile fetched successfully",
    "user": {
        "fullname": {
            "firstname": "John",
            "lastname": "Doe"
        },
        "email": "john.doe@example.com",
        "_id": "user_id"
    }
}
```

#### Error Responses

##### Authentication Error
- **Status Code**: 401 Unauthorized
- **Response Body**: Error message indicating invalid or missing token

##### Server Error
- **Status Code**: 500 Internal Server Error
- **Response Body**: Error message from the server

### Notes
- This endpoint requires authentication
- The password field is not returned in the response for security reasons

## Logout User
`GET /users/logout`

Logs out the authenticated user by invalidating their JWT token.

### Authentication
- Requires valid JWT token in Authorization header or cookie
- Token format: `Bearer <token>` or cookie named `token`

### Response

#### Success Response
- **Status Code**: 200 OK
- **Response Body**:
```json
{
    "message": "User logged out successfully"
}
```

#### Error Responses

##### Authentication Error
- **Status Code**: 401 Unauthorized
- **Response Body**: Error message indicating invalid or missing token

##### Server Error
- **Status Code**: 500 Internal Server Error
- **Response Body**: Error message from the server

### Notes
- This endpoint requires authentication
- The token is blacklisted after logout
- The token cookie is cleared from the client
- The token can be provided either in the Authorization header or as a cookie 

# Captain API Documentation

## Register Captain
`POST /captains/register`

Registers a new captain (driver) in the system with their vehicle information.

### Request Body
```json
{
    "fullname": {
        "firstname": "John",
        "lastname": "Doe"
    },
    "email": "john.doe@example.com",
    "password": "password123",
    "vehicle": {
        "color": "Black",
        "plate": "ABC123XYZ456",
        "capacity": 4,
        "vehicleType": "car"
    }
}
```

### Required Fields
- `fullname.firstname`: String (minimum 3 characters)
- `fullname.lastname`: String (minimum 3 characters)
- `email`: Valid email address
- `password`: String (minimum 6 characters)
- `vehicle.color`: String (minimum 3 characters)
- `vehicle.plate`: String (minimum 10 characters)
- `vehicle.capacity`: Number (minimum 1)
- `vehicle.vehicleType`: String (must be one of: "car", "motorcycle", "auto")

### Validation Rules
- First name must be at least 3 characters long
- Last name must be at least 3 characters long
- Email must be a valid email format
- Password must be at least 6 characters long
- Vehicle color must be at least 3 characters long
- Vehicle plate must be at least 10 characters long
- Vehicle capacity must be at least 1
- Vehicle type must be one of: car, motorcycle, auto

### Response

#### Success Response
- **Status Code**: 201 Created
- **Response Body**:
```json
{
    "success": true,
    "data": {
        "fullname": {
            "firstname": "John",
            "lastname": "Doe"
        },
        "email": "john.doe@example.com",
        "status": "inactive",
        "vehicle": {
            "color": "Black",
            "plate": "ABC123XYZ456",
            "capacity": 4,
            "vehicleType": "car"
        },
        "_id": "captain_id"
    },
    "token": "jwt_token"
}
```

#### Error Responses

##### Validation Error
- **Status Code**: 400 Bad Request
- **Response Body**:
```json
{
    "errors": [
        {
            "msg": "Invalid Email",
            "param": "email",
            "location": "body"
        }
    ]
}
```

##### Duplicate Email Error
- **Status Code**: 400 Bad Request
- **Response Body**:
```json
{
    "message": "Captain already registered"
}
```

##### Server Error
- **Status Code**: 500 Internal Server Error
- **Response Body**: Error message from the server

### Notes
- The password is automatically hashed before being stored in the database
- The response includes a JWT token that can be used for authentication
- The password field is not returned in the response for security reasons
- The captain's initial status is set to "inactive"
- The JWT token expires after 24 hours 

## Login Captain
`POST /captains/login`

Authenticates a captain and returns a JWT token for subsequent authenticated requests.

### Request Body
```json
{
    "email": "john.doe@example.com",
    "password": "password123"
}
```

### Required Fields
- `email`: Valid email address
- `password`: String (minimum 6 characters)

### Validation Rules
- Email must be a valid email format
- Password must be at least 6 characters long

### Response

#### Success Response
- **Status Code**: 200 OK
- **Response Body**:
```json
{
    "token": "jwt_token",
    "captain": {
        "fullname": {
            "firstname": "John",
            "lastname": "Doe"
        },
        "email": "john.doe@example.com",
        "status": "inactive",
        "vehicle": {
            "color": "Black",
            "plate": "ABC123XYZ456",
            "capacity": 4,
            "vehicleType": "car"
        },
        "_id": "captain_id"
    }
}
```

#### Error Responses

##### Validation Error
- **Status Code**: 400 Bad Request
- **Response Body**:
```json
{
    "errors": [
        {
            "msg": "Invalid Email",
            "param": "email",
            "location": "body"
        }
    ]
}
```

##### Authentication Error
- **Status Code**: 401 Unauthorized
- **Response Body**:
```json
{
    "message": "Invalid email or password"
}
```

##### Server Error
- **Status Code**: 500 Internal Server Error
- **Response Body**: Error message from the server

### Notes
- The token is set as a cookie in the response
- The JWT token expires after 24 hours

## Get Captain Profile
`GET /captains/profile`

Retrieves the authenticated captain's profile information.

### Authentication
- Requires valid JWT token in Authorization header or cookie
- Token format: `Bearer <token>` or cookie named `token`

### Response

#### Success Response
- **Status Code**: 200 OK
- **Response Body**:
```json
{
    "captain": {
        "fullname": {
            "firstname": "John",
            "lastname": "Doe"
        },
        "email": "john.doe@example.com",
        "status": "inactive",
        "vehicle": {
            "color": "Black",
            "plate": "ABC123XYZ456",
            "capacity": 4,
            "vehicleType": "car"
        },
        "_id": "captain_id"
    }
}
```

#### Error Responses

##### Authentication Error
- **Status Code**: 401 Unauthorized
- **Response Body**: Error message indicating invalid or missing token

##### Server Error
- **Status Code**: 500 Internal Server Error
- **Response Body**: Error message from the server

### Notes
- This endpoint requires authentication
- The password field is not returned in the response for security reasons

## Logout Captain
`GET /captains/logout`

Logs out the authenticated captain by invalidating their JWT token.

### Authentication
- Requires valid JWT token in Authorization header or cookie
- Token format: `Bearer <token>` or cookie named `token`

### Response

#### Success Response
- **Status Code**: 200 OK
- **Response Body**:
```json
{
    "message": "Logout Successfull!"
}
```

#### Error Responses

##### Authentication Error
- **Status Code**: 401 Unauthorized
- **Response Body**: Error message indicating invalid or missing token

##### Server Error
- **Status Code**: 500 Internal Server Error
- **Response Body**: Error message from the server

### Notes
- This endpoint requires authentication
- The token is blacklisted after logout
- The token cookie is cleared from the client
- The token can be provided either in the Authorization header or as a cookie 

# Maps API Documentation

## Get Location Suggestions
`GET /maps/get-suggestions`

Retrieves location suggestions based on user input using Google Places Autocomplete API.

### Authentication
- Requires valid JWT token in Authorization header or cookie
- Token format: `Bearer <token>` or cookie named `token`

### Query Parameters
- `query`: String (minimum 3 characters) - The search term for location suggestions

### Response

#### Success Response
- **Status Code**: 200 OK
- **Response Body**: Array of location suggestions
```json
[
    "123 Main Street, New York, NY",
    "123 Main Street, Chicago, IL",
    "123 Main Street, Los Angeles, CA"
]
```

#### Error Responses

##### Validation Error
- **Status Code**: 400 Bad Request
- **Response Body**:
```json
{
    "errors": [
        {
            "msg": "Invalid query",
            "param": "query",
            "location": "query"
        }
    ]
}
```

##### Not Found Error
- **Status Code**: 404 Not Found
- **Response Body**:
```json
{
    "error": "Suggestions not found"
}
```

## Get Coordinates
`GET /maps/get-coordinates`

Retrieves coordinates (latitude and longitude) for a given address using Google Geocoding API.

### Authentication
- Requires valid JWT token in Authorization header or cookie
- Token format: `Bearer <token>` or cookie named `token`

### Query Parameters
- `address`: String (minimum 3 characters) - The address to get coordinates for

### Response

#### Success Response
- **Status Code**: 200 OK
- **Response Body**:
```json
{
    "lat": 40.7128,
    "lng": -74.0060,
    "formattedAddress": "New York, NY, USA",
    "placeId": "ChIJOwg_06VPwokRYvSqclXVUBo",
    "types": ["locality", "political"]
}
```

#### Error Responses

##### Validation Error
- **Status Code**: 400 Bad Request
- **Response Body**:
```json
{
    "errors": [
        {
            "msg": "Invalid address",
            "param": "address",
            "location": "query"
        }
    ]
}
```

##### Not Found Error
- **Status Code**: 404 Not Found
- **Response Body**:
```json
{
    "error": "Coordinates not found"
}
```

## Get Distance and Time
`GET /maps/get-distance-time`

Calculates the distance and travel time between two locations using Google Distance Matrix API.

### Authentication
- Requires valid JWT token in Authorization header or cookie
- Token format: `Bearer <token>` or cookie named `token`

### Query Parameters
- `origin`: String (minimum 3 characters) - The starting location
- `destination`: String (minimum 3 characters) - The ending location

### Response

#### Success Response
- **Status Code**: 200 OK
- **Response Body**:
```json
{
    "distance": {
        "text": "5.2 km",
        "value": 5200
    },
    "duration": {
        "text": "12 mins",
        "value": 720
    },
    "originAddress": "123 Main St, New York, NY",
    "destinationAddress": "456 Park Ave, New York, NY"
}
```

#### Error Responses

##### Validation Error
- **Status Code**: 400 Bad Request
- **Response Body**:
```json
{
    "errors": [
        {
            "msg": "Invalid origin",
            "param": "origin",
            "location": "query"
        }
    ]
}
```

##### Not Found Error
- **Status Code**: 404 Not Found
- **Response Body**:
```json
{
    "error": "Distance and time not found"
}
```

# Ride API Documentation

## Create Ride
`POST /rides/create-ride`

Creates a new ride request with pickup and destination locations.

### Authentication
- Requires valid JWT token in Authorization header or cookie
- Token format: `Bearer <token>` or cookie named `token`

### Request Body
```json
{
    "pickup": "123 Main Street, New York, NY",
    "destination": "456 Park Avenue, New York, NY",
    "vehicleType": "car"
}
```

### Required Fields
- `pickup`: String (minimum 3 characters) - The pickup location
- `destination`: String (minimum 3 characters) - The destination location
- `vehicleType`: String (must be one of: "car", "moto", "auto") - The type of vehicle requested

### Validation Rules
- Pickup and destination must be at least 3 characters long
- Vehicle type must be one of: car, moto, auto

### Response

#### Success Response
- **Status Code**: 201 Created
- **Response Body**:
```json
{
    "user": "user_id",
    "pickup": "123 Main Street, New York, NY",
    "destination": "456 Park Avenue, New York, NY",
    "fare": 150,
    "status": "pending",
    "_id": "ride_id"
}
```

#### Error Responses

##### Validation Error
- **Status Code**: 400 Bad Request
- **Response Body**:
```json
{
    "errors": [
        {
            "msg": "Invalid pickup address",
            "param": "pickup",
            "location": "body"
        }
    ]
}
```

##### Server Error
- **Status Code**: 500 Internal Server Error
- **Response Body**:
```json
{
    "error": "Error message"
}
```

### Notes
- The fare is automatically calculated based on distance, time, and vehicle type
- An OTP is generated for ride verification
- The ride status is initially set to "pending"
- The response includes the calculated fare for the ride

## Get Fare
`GET /rides/get-fare`

Calculates the fare for a ride based on pickup and destination locations.

### Authentication
- Requires valid JWT token in Authorization header or cookie
- Token format: `Bearer <token>` or cookie named `token`

### Query Parameters
- `pickup`: String (minimum 3 characters) - The pickup location
- `destination`: String (minimum 3 characters) - The destination location

### Response

#### Success Response
- **Status Code**: 200 OK
- **Response Body**:
```json
{
    "auto": 80,
    "car": 150,
    "moto": 65
}
```

#### Error Responses

##### Validation Error
- **Status Code**: 400 Bad Request
- **Response Body**:
```json
{
    "errors": [
        {
            "msg": "Invalid pickup address",
            "param": "pickup",
            "location": "query"
        }
    ]
}
```

##### Server Error
- **Status Code**: 500 Internal Server Error
- **Response Body**:
```json
{
    "message": "Error message"
}
```

### Notes
- The fare is calculated based on:
  - Base fare for each vehicle type
  - Distance-based rate per kilometer
  - Time-based rate per minute
- Base fares:
  - Auto: ₹30
  - Car: ₹50
  - Moto: ₹20
- Per kilometer rates:
  - Auto: ₹10/km
  - Car: ₹15/km
  - Moto: ₹8/km
- Per minute rates:
  - Auto: ₹2/min
  - Car: ₹3/min
  - Moto: ₹1.5/min
- The response includes fares for all vehicle types
- All fares are rounded to the nearest integer