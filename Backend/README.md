# Sweet Shop Management System - Backend API

A RESTful API backend for managing a sweet shop built with Node.js, TypeScript, and Express. This system provides comprehensive sweet inventory management with local JSON file storage.

## 🚀 Features

- **Sweet Management**: Full CRUD operations for sweet inventory
- **Search & Filter**: Advanced search functionality by name, category, and price range
- **Inventory Control**: Purchase and restock operations with quantity tracking
- **Local Storage**: JSON file-based storage system (no database required)
- **Input Validation**: Comprehensive data validation using Joi
- **Error Handling**: Centralized error handling with detailed error messages
- **TypeScript**: Full TypeScript support for type safety
- **Testing**: Comprehensive test suite with Jest
- **Open Access**: No authentication required for easy access

## 📁 Project Structure

```
Backend/
├── src/
│   ├── controllers/          # Request handlers
│   │   └── SweetController.ts
│   ├── services/            # Business logic
│   │   └── SweetService.ts
│   ├── routes/              # API route definitions
│   │   └── sweetRoutes.ts
│   ├── storage/             # Local storage implementation
│   │   └── localStorage.ts
│   ├── models/              # Data models and types
│   │   └── Sweet.ts
│   ├── middleware/          # Express middleware
│   │   └── errorHandler.ts
│   ├── utils/               # Utility functions
│   │   └── validation.ts
│   ├── __tests__/           # Test files
│   └── index.ts             # Application entry point
├── data/                    # JSON storage files
│   └── sweets.json
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository and navigate to backend:**
   ```bash
   cd Backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   PORT=3000
   NODE_ENV=development
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Verify installation:**
   Visit `http://localhost:3000/health` to check if the API is running.

## 🔧 Available Scripts

```bash
npm run dev          # Start development server with hot reload
npm run build        # Build TypeScript to JavaScript
npm start           # Start production server
npm test            # Run test suite
npm run test:watch  # Run tests in watch mode
npm run lint        # Run ESLint
```

## 📊 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Sweet Management Endpoints

#### 1. Get All Sweets
```http
GET /api/sweets
```

**Query Parameters:**
- `limit` (optional): Number of items to return (default: 50)
- `offset` (optional): Number of items to skip (default: 0)

**Response:**
```json
{
  "success": true,
  "data": {
    "sweets": [
      {
        "id": "uuid",
        "name": "Chocolate Bar",
        "category": "Chocolate",
        "price": 299.99,
        "quantity": 50,
        "createdAt": "2025-09-20T10:00:00.000Z",
        "updatedAt": "2025-09-20T10:00:00.000Z"
      }
    ],
    "total": 1,
    "limit": 50,
    "offset": 0
  }
}
```

#### 2. Get Sweet by ID
```http
GET /api/sweets/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "sweet": {
      "id": "uuid",
      "name": "Chocolate Bar",
      "category": "Chocolate",
      "price": 299.99,
      "quantity": 50,
      "createdAt": "2025-09-20T10:00:00.000Z",
      "updatedAt": "2025-09-20T10:00:00.000Z"
    }
  }
}
```

#### 3. Create New Sweet
```http
POST /api/sweets
```

**Request Body:**
```json
{
  "name": "Gummy Bears",
  "category": "Gummy",
  "price": 149.99,
  "quantity": 100
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "sweet": {
      "id": "generated-uuid",
      "name": "Gummy Bears",
      "category": "Gummy",
      "price": 149.99,
      "quantity": 100,
      "createdAt": "2025-09-20T10:00:00.000Z",
      "updatedAt": "2025-09-20T10:00:00.000Z"
    }
  }
}
```

#### 4. Update Sweet
```http
PUT /api/sweets/:id
```

**Request Body:**
```json
{
  "name": "Premium Chocolate Bar",
  "price": 399.99
}
```

#### 5. Delete Sweet
```http
DELETE /api/sweets/:id
```

**Response:**
```json
{
  "success": true,
  "message": "Sweet deleted successfully"
}
```

#### 6. Search Sweets
```http
GET /api/sweets/search
```

**Query Parameters:**
- `name` (optional): Search by name (partial match)
- `category` (optional): Filter by category
- `minPrice` (optional): Minimum price filter
- `maxPrice` (optional): Maximum price filter
- `limit` (optional): Number of results (default: 50)
- `offset` (optional): Skip results (default: 0)

**Example:**
```http
GET /api/sweets/search?name=chocolate&minPrice=200&maxPrice=400
```

#### 7. Purchase Sweet
```http
POST /api/sweets/:id/purchase
```

**Request Body:**
```json
{
  "quantity": 5
}
```

#### 8. Restock Sweet
```http
POST /api/sweets/:id/restock
```

**Request Body:**
```json
{
  "quantity": 25
}
```

### Health Check

#### Health Status
```http
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-09-20T10:00:00.000Z",
  "uptime": "0:05:30",
  "environment": "development"
}
```

## 💾 Data Storage

The application uses a local JSON file storage system:

- **Storage Location**: `data/sweets.json`
- **Automatic Initialization**: Creates sample data on first run
- **Thread-Safe**: Uses file locking for concurrent access
- **Backup**: Automatic backup creation before data modifications

### Sample Data Structure

The `sweets.json` file contains an array of sweet objects:

```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Chocolate Truffle",
    "category": "Chocolate",
    "price": 199.99,
    "quantity": 25,
    "createdAt": "2025-09-20T10:00:00.000Z",
    "updatedAt": "2025-09-20T10:00:00.000Z"
  }
]
```

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Coverage

The test suite covers:
- ✅ Sweet CRUD operations
- ✅ Search functionality
- ✅ Purchase and restock operations
- ✅ Input validation
- ✅ Error handling
- ✅ Local storage operations

### Test Files

- `src/__tests__/app.test.ts` - Application integration tests
- `src/__tests__/sweets.test.ts` - Sweet management tests

## 🔒 Error Handling

The API uses standardized error responses:

```json
{
  "success": false,
  "error": "SWEET_NOT_FOUND",
  "message": "Sweet with ID 'invalid-id' not found",
  "statusCode": 404
}
```

### Common Error Codes

- `400` - Bad Request (validation errors)
- `404` - Not Found (sweet doesn't exist)
- `409` - Conflict (insufficient quantity)
- `500` - Internal Server Error

## 🚀 Deployment

### Production Build

```bash
npm run build
npm start
```

### Environment Variables

```env
PORT=3000
NODE_ENV=production
```

### Docker Deployment (Optional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
COPY data ./data
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Development

### Code Style

- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting
- Conventional commits for version control

### Adding New Features

1. **Create feature branch:**
   ```bash
   git checkout -b feature/new-feature
   ```

2. **Implement feature with tests:**
   - Add types in `src/models/`
   - Implement service logic in `src/services/`
   - Add controller methods in `src/controllers/`
   - Create routes in `src/routes/`
   - Write tests in `src/__tests__/`

3. **Run tests and linting:**
   ```bash
   npm test
   npm run lint
   ```

## 📝 API Usage Examples

### Using curl

```bash
# Get all sweets
curl -X GET http://localhost:3000/api/sweets

# Create a sweet
curl -X POST http://localhost:3000/api/sweets \
  -H "Content-Type: application/json" \
  -d '{"name":"Lollipop","category":"Hard Candy","price":99.99,"quantity":50}'

# Search sweets
curl -X GET "http://localhost:3000/api/sweets/search?name=chocolate&minPrice=100"

# Purchase sweet
curl -X POST http://localhost:3000/api/sweets/[SWEET_ID]/purchase \
  -H "Content-Type: application/json" \
  -d '{"quantity":3}'
```

### Using JavaScript/Fetch

```javascript
// Get all sweets
const response = await fetch('http://localhost:3000/api/sweets');
const data = await response.json();

// Create sweet
const newSweet = await fetch('http://localhost:3000/api/sweets', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'Cotton Candy',
    category: 'Spun Sugar',
    price: 249.99,
    quantity: 30
  })
});
```

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use:**
   ```bash
   # Kill process using port 3000
   netstat -ano | findstr :3000
   taskkill /PID [PID_NUMBER] /F
   ```

2. **JSON file corruption:**
   - Delete `data/sweets.json`
   - Restart server to regenerate sample data

3. **TypeScript compilation errors:**
   ```bash
   npm run build
   ```

## 📞 Support

For issues and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the test files for usage examples

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
