# 🍭 Sweet Shop Management System

A full-stack web application for managing a sweet shop inventory with modern technology stack. Built with Node.js/TypeScript backend, React frontend, and local JSON storage for simplicity and ease of deployment.

## 📋 Project Overview

The Sweet Shop Management System is a comprehensive solution for managing sweet inventory, tracking purchases, restocking operations, and searching products. This system eliminates the need for complex database setup by using local JSON file storage while maintaining full functionality and data persistence.

### 🎯 Key Features

- **📦 Inventory Management**: Complete CRUD operations for sweet products
- **🔍 Advanced Search**: Filter by name, category, and price range
- **💰 Purchase System**: Handle customer purchases with quantity tracking
- **📈 Restock Operations**: Easy inventory restocking with admin controls
- **💾 Local Storage**: No database required - uses JSON files
- **🎨 Modern UI**: Responsive design with Tailwind CSS
- **🔒 Type Safety**: Full TypeScript implementation
- **🧪 Testing**: Comprehensive test coverage
- **🚀 Easy Deployment**: Simple setup and deployment process

## 🏗️ Project Architecture

```
Sweet Shop Management System/
├── Backend/                    # Node.js/Express API Server
│   ├── src/
│   │   ├── controllers/        # Request handlers
│   │   ├── services/          # Business logic
│   │   ├── routes/            # API routes
│   │   ├── storage/           # Local JSON storage
│   │   ├── models/            # Data models
│   │   ├── middleware/        # Express middleware
│   │   ├── utils/             # Utility functions
│   │   └── __tests__/         # Test files
│   ├── data/                  # JSON storage files
│   └── README.md              # Backend documentation
├── Frontend/                   # React SPA Application
│   ├── src/
│   │   ├── components/        # UI components
│   │   ├── pages/             # Page components
│   │   ├── hooks/             # Custom React hooks
│   │   ├── services/          # API service layer
│   │   ├── types/             # TypeScript definitions
│   │   └── test/              # Test files
│   ├── public/                # Static assets
│   └── README.md              # Frontend documentation
└── README.md                  # This file
```

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **Storage**: Local JSON files
- **Validation**: Joi
- **Testing**: Jest
- **Documentation**: OpenAPI/Swagger ready

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: React Query (TanStack Query)
- **Forms**: React Hook Form
- **Testing**: Vitest + React Testing Library
- **Notifications**: React Hot Toast

### Development Tools
- **Package Manager**: npm
- **Code Quality**: ESLint + Prettier
- **Type Checking**: TypeScript strict mode
- **Hot Reload**: Nodemon (Backend) + Vite HMR (Frontend)

## 🚀 Quick Start Guide

### Prerequisites

Ensure you have the following installed:
- **Node.js**: Version 18 or higher
- **npm**: Comes with Node.js
- **Git**: For cloning the repository

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd sweet-shop-management
   ```

2. **Setup Backend:**
   ```bash
   cd Backend
   npm install
   cp .env.example .env
   npm run dev
   ```
   The backend will start on `http://localhost:3000`

3. **Setup Frontend (in a new terminal):**
   ```bash
   cd Frontend
   npm install
   npm run dev
   ```
   The frontend will start on `http://localhost:5173`

4. **Access the Application:**
   Open your browser and visit `http://localhost:5173`

## 📊 API Overview

### Base URL
```
http://localhost:3000/api
```

### Core Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Health check |
| `GET` | `/sweets` | Get all sweets |
| `POST` | `/sweets` | Create new sweet |
| `GET` | `/sweets/:id` | Get sweet by ID |
| `PUT` | `/sweets/:id` | Update sweet |
| `DELETE` | `/sweets/:id` | Delete sweet |
| `GET` | `/sweets/search` | Search sweets |
| `POST` | `/sweets/:id/purchase` | Purchase sweet |
| `POST` | `/sweets/:id/restock` | Restock sweet |

For detailed API documentation, see [Backend README](Backend/README.md).

## 🎨 User Interface

### Main Features

1. **Sweet Inventory Grid**: Responsive card layout displaying all sweets
2. **Search & Filter Bar**: Real-time search with multiple filter options
3. **Add Sweet Modal**: Form for creating new sweet products
4. **Edit Sweet Modal**: Form for updating existing products
5. **Purchase Controls**: Quantity selector and purchase buttons
6. **Restock Management**: Admin controls for inventory management

### Responsive Design

- **Desktop**: Multi-column grid layout with full functionality
- **Tablet**: Adapted grid with touch-friendly controls
- **Mobile**: Single-column layout optimized for touch

For detailed UI documentation, see [Frontend README](Frontend/README.md).

## 💾 Data Storage

### Local JSON Storage

The system uses a custom local storage implementation:

- **File Location**: `Backend/data/sweets.json`
- **Format**: JSON array of sweet objects
- **Persistence**: Automatic file operations with backup
- **Thread Safety**: File locking for concurrent access
- **Initialization**: Automatic sample data creation

### Sample Data Structure

```json
{
  "id": "uuid-string",
  "name": "Chocolate Truffle",
  "category": "Chocolate",
  "price": 299.99,
  "quantity": 25,
  "createdAt": "2025-09-20T10:00:00.000Z",
  "updatedAt": "2025-09-20T10:00:00.000Z"
}
```

## 🧪 Testing

### Backend Testing
```bash
cd Backend
npm test                # Run all tests
npm run test:watch      # Watch mode
npm run test:coverage   # Coverage report
```

### Frontend Testing
```bash
cd Frontend
npm test                # Run all tests
npm run test:watch      # Watch mode
npm run test:coverage   # Coverage report
```

### Test Coverage

- **Backend**: Controllers, services, storage operations, validation
- **Frontend**: Components, hooks, API integration, user interactions

## 🚀 Deployment

### Development Environment

1. **Start Backend:**
   ```bash
   cd Backend && npm run dev
   ```

2. **Start Frontend:**
   ```bash
   cd Frontend && npm run dev
   ```

### Production Build

1. **Build Backend:**
   ```bash
   cd Backend
   npm run build
   npm start
   ```

2. **Build Frontend:**
   ```bash
   cd Frontend
   npm run build
   npm run preview
   ```

### Docker Deployment

#### Backend Dockerfile
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY Backend/package*.json ./
RUN npm ci --only=production
COPY Backend/dist ./dist
COPY Backend/data ./data
EXPOSE 3000
CMD ["npm", "start"]
```

#### Frontend Dockerfile
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY Frontend/package*.json ./
RUN npm ci
COPY Frontend/ .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Docker Compose
```yaml
version: '3.8'
services:
  backend:
    build: 
      context: .
      dockerfile: Backend/Dockerfile
    ports:
      - "3000:3000"
    volumes:
      - ./Backend/data:/app/data

  frontend:
    build:
      context: .
      dockerfile: Frontend/Dockerfile
    ports:
      - "80:80"
    depends_on:
      - backend
```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

#### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:3000
VITE_NODE_ENV=development
```

## 📈 Performance & Scalability

### Current Implementation
- **Storage**: Local JSON files (suitable for small to medium datasets)
- **Concurrency**: File-based locking for data consistency
- **Caching**: React Query for frontend caching
- **Bundle Size**: Optimized with Vite tree-shaking

### Scalability Considerations
- **Database Migration**: Easy migration path to PostgreSQL/MongoDB
- **Caching**: Redis integration for session management
- **CDN**: Static asset delivery optimization
- **Load Balancing**: Horizontal scaling with reverse proxy

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use:**
   ```bash
   # Kill process using port 3000
   netstat -ano | findstr :3000
   taskkill /PID [PID] /F
   ```

2. **Node Modules Issues:**
   ```bash
   # Clear and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **API Connection Failed:**
   ```bash
   # Check backend status
   curl http://localhost:3000/health
   ```

4. **Build Errors:**
   ```bash
   # Type checking
   npm run type-check
   
   # Linting
   npm run lint
   ```

## 🤝 Contributing

### Development Workflow

1. **Fork the repository**
2. **Create feature branch:**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make changes with tests**
4. **Run quality checks:**
   ```bash
   npm run lint
   npm test
   npm run type-check
   ```
5. **Commit with conventional commits:**
   ```bash
   git commit -m "feat: add amazing feature"
   ```
6. **Push and create Pull Request**

### Code Standards

- **TypeScript**: Strict mode enabled
- **ESLint**: Airbnb configuration
- **Prettier**: Automatic formatting
- **Testing**: Minimum 80% coverage
- **Documentation**: JSDoc for complex functions

## 📚 Documentation

### Project Documentation
- [Backend API Documentation](Backend/README.md)
- [Frontend Application Guide](Frontend/README.md)
- [API Reference](Backend/README.md#api-documentation)
- [Component Library](Frontend/README.md#ui-components-overview)

### External Resources
- [Node.js Documentation](https://nodejs.org/docs/)
- [React Documentation](https://reactjs.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Express.js Guide](https://expressjs.com/guide/)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 🔄 Version History

### Version 1.0.0 (Current)
- ✅ Complete backend API with local storage
- ✅ React frontend with full functionality
- ✅ Authentication removed for open access
- ✅ Comprehensive testing suite
- ✅ Production-ready deployment

### Planned Features (Future Versions)
- 📱 Mobile app with React Native
- 🗄️ Database migration support
- 📊 Analytics dashboard
- 🔔 Real-time notifications
- 📈 Sales reporting
- 🏪 Multi-store support

## 🎯 Use Cases

### Small Sweet Shops
- **Inventory Tracking**: Keep track of sweet stock levels
- **Sales Management**: Handle daily sales transactions
- **Quick Setup**: No database configuration required

### Educational Projects
- **Learning Full-Stack**: Complete example of modern web development
- **TypeScript Practice**: Real-world TypeScript implementation
- **Testing Examples**: Comprehensive testing patterns

### Prototyping
- **MVP Development**: Quick prototype for sweet shop businesses
- **Proof of Concept**: Demonstrate modern web app capabilities
- **Portfolio Project**: Showcase full-stack development skills

## 🆘 Support

### Getting Help

1. **Documentation**: Check the README files in Backend/ and Frontend/
2. **Issues**: Create an issue in the repository
3. **Discussions**: Use GitHub Discussions for questions
4. **Code Examples**: Check the test files for usage examples

### Reporting Bugs

When reporting bugs, please include:
- Operating system and version
- Node.js version
- Steps to reproduce
- Expected vs actual behavior
- Error messages and stack traces

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team**: For the amazing React framework
- **Express.js**: For the robust web framework
- **TypeScript Team**: For bringing type safety to JavaScript
- **Tailwind CSS**: For the utility-first CSS framework
- **Vite**: For the lightning-fast build tool
- **Open Source Community**: For the incredible ecosystem

---

**Made with ❤️ for sweet shop management**

For detailed setup and usage instructions, please refer to the individual README files in the [Backend](Backend/README.md) and [Frontend](Frontend/README.md) directories.