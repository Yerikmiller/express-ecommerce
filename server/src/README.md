# Server Architecture (Clean/Hexagonal Architecture)

This directory follows Clean Architecture and Domain-Driven Design (DDD) principles to create a maintainable and testable codebase with clear separation of concerns.

## Directory Structure

### 1. Core Layer (Domain)
```
src/
└── core/
    ├── entities/         # Business entities with identity and behavior
    ├── value-objects/    # Immutable value objects
    ├── repositories/     # Repository interfaces (ports)
    ├── services/         # Domain services
    └── events/           # Domain events and handlers
```

### 2. Application Layer
```
src/
└── app/
    ├── use-cases/       # Application use cases
    ├── dto/             # Data Transfer Objects
    └── mappers/         # Mappers between layers
```

### 3. API Layer (Presentation)
```
src/
└── api/
    ├── controllers/     # Request handlers
    ├── middlewares/     # Express middlewares
    ├── routes/          # Route definitions
    ├── validators/      # Request validation
    └── docs/            # API documentation
```

### 4. Infrastructure Layer
```
src/
└── infrastructure/
    ├── database/        # Database connections and models
    │   ├── models/      # SQL/NoSQL models
    │   └── migrations/  # Database migrations
    ├── repositories/    # Repository implementations
    ├── config/          # Configuration management
    └── logging/         # Logging setup
```

## How to Code in This Structure

### 1. Creating a New Feature

1. **Define Domain Model** (in `core/entities/`)
   ```typescript
   // core/entities/User.ts
   export class User {
     constructor(
       public readonly id: string,
       public email: string,
       private password: string,
       public status: 'active' | 'inactive' = 'active'
     ) {}

     deactivate() {
       this.status = 'inactive';
     }
   }
   ```

2. **Create Repository Interface** (in `core/repositories/`)
   ```typescript
   // core/repositories/UserRepository.ts
   import { User } from '../entities/User';
   
   export interface IUserRepository {
     findById(id: string): Promise<User | null>;
     findByEmail(email: string): Promise<User | null>;
     save(user: User): Promise<void>;
   }
   ```

3. **Create API Controller** (in `api/controllers/`)
   ```typescript
   // api/controllers/UserController.ts
   import { Request, Response } from 'express';
   import { CreateUserUseCase } from '../../app/use-cases/CreateUser';
   import { UserRepository } from '../../infrastructure/repositories/UserRepository';
   import { validationResult } from 'express-validator';
   
   export class UserController {
     private createUserUseCase: CreateUserUseCase;
     
     constructor() {
       const userRepository = new UserRepository();
       this.createUserUseCase = new CreateUserUseCase(userRepository);
     }
     
     async createUser(req: Request, res: Response) {
       try {
         // Validate request
         const errors = validationResult(req);
         if (!errors.isEmpty()) {
           return res.status(400).json({ errors: errors.array() });
         }
         
         const { email, password } = req.body;
         const user = await this.createUserUseCase.execute(email, password);
         
         // Return user data (excluding sensitive information)
         res.status(201).json({
           id: user.id,
           email: user.email,
           status: user.status,
           createdAt: new Date().toISOString()
         });
       } catch (error) {
         // Handle specific error types
         if (error.message.includes('already exists')) {
           return res.status(409).json({ error: error.message });
         }
         console.error('Error creating user:', error);
         res.status(500).json({ error: 'Internal server error' });
       }
     }
     
     // Add other controller methods (getUser, updateUser, deleteUser, etc.)
   }
   ```

4. **Create API Routes** (in `api/routes/`)
   ```typescript
   // api/routes/user.routes.ts
   import { Router } from 'express';
   import { UserController } from '../controllers/UserController';
   import { body } from 'express-validator';
   
   const router = Router();
   const userController = new UserController();
   
   // Input validation
   const validateUser = [
     body('email').isEmail().normalizeEmail(),
     body('password').isLength({ min: 8 })
   ];
   
   // Routes
   router.post('/users', validateUser, userController.createUser.bind(userController));
   
   export default router;
   ```

5. **Set up Express App** (in `api/app.ts`)
   ```typescript
   // api/app.ts
   import express from 'express';
   import cors from 'cors';
   import helmet from 'helmet';
   import morgan from 'morgan';
   import userRoutes from './routes/user.routes';
   import { errorHandler } from './middlewares/errorHandler';
   
   const app = express();
   
   // Middleware
   app.use(helmet());
   app.use(cors());
   app.use(express.json());
   app.use(morgan('dev'));
   
   // API Routes
   app.use('/api', userRoutes);
   
   // Health check endpoint
   app.get('/health', (req, res) => {
     res.status(200).json({ status: 'ok' });
   });
   
   // 404 Handler
   app.use((req, res) => {
     res.status(404).json({ error: 'Not Found' });
   });
   
   // Error handling
   app.use(errorHandler);
   
   export default app;
   ```

6. **Error Handling Middleware** (in `api/middlewares/errorHandler.ts`)
   ```typescript
   // api/middlewares/errorHandler.ts
   import { Request, Response, NextFunction } from 'express';
   
   interface ErrorResponse {
     status: number;
     message: string;
     errors?: any[];
   }
   
   export function errorHandler(
     err: Error,
     req: Request,
     res: Response<ErrorResponse>,
     next: NextFunction
   ) {
     console.error(err.stack);
     
     // Handle different types of errors
     if (err.name === 'ValidationError') {
       return res.status(400).json({
         status: 400,
         message: 'Validation Error',
         errors: [err.message]
       });
     }
     
     if (err.name === 'UnauthorizedError') {
       return res.status(401).json({
         status: 401,
         message: 'Unauthorized'
       });
     }
     
     // Default error response
     res.status(500).json({
       status: 500,
       message: 'Internal Server Error'
     });
   }
   ```

7. **Implement Use Case** (in `app/use-cases/`)
   ```typescript
   // app/use-cases/CreateUser.ts
   import { User } from '../../core/entities/User';
   import { IUserRepository } from '../../core/repositories/UserRepository';
   
   export class CreateUserUseCase {
     constructor(private userRepository: IUserRepository) {}
     
     async execute(email: string, password: string): Promise<User> {
       const existingUser = await this.userRepository.findByEmail(email);
       if (existingUser) {
         throw new Error('User with this email already exists');
       }
       
       const user = new User(
         crypto.randomUUID(),
         email,
         await this.hashPassword(password)
       );
       
       await this.userRepository.save(user);
       return user;
     }
     
     private async hashPassword(password: string): Promise<string> {
       // Implementation for password hashing
       return Promise.resolve(password);
     }
   }
   ```

4. **Implement Repository** (in `infrastructure/repositories/`)
   ```typescript
   // infrastructure/repositories/UserRepositoryImpl.ts
   import { IUserRepository } from '../../core/repositories/UserRepository';
   import { User } from '../../core/entities/User';
   import { db } from '../database/models';
   
   export class UserRepository implements IUserRepository {
     async findById(id: string): Promise<User | null> {
       const user = await db.User.findByPk(id);
       return user ? this.toDomain(user) : null;
     }
     
     async findByEmail(email: string): Promise<User | null> {
       const user = await db.User.findOne({ where: { email } });
       return user ? this.toDomain(user) : null;
     }
     
     async save(user: User): Promise<void> {
       await db.User.upsert({
         id: user.id,
         email: user.email,
         password: user.password,
         status: user.status
       });
     }
     
     private toDomain(user: any): User {
       return new User(
         user.id,
         user.email,
         user.password,
         user.status
       );
     }
   }
   ```

5. **Create Controller** (in `app/controllers/`)
   ```typescript
   // app/controllers/UserController.ts
   import { Request, Response } from 'express';
   import { CreateUserUseCase } from '../use-cases/CreateUser';
   import { UserRepository } from '../../infrastructure/repositories/UserRepository';
   
   export class UserController {
     private createUserUseCase: CreateUserUseCase;
     
     constructor() {
       const userRepository = new UserRepository();
       this.createUserUseCase = new CreateUserUseCase(userRepository);
     }
     
     async createUser(req: Request, res: Response) {
       try {
         const { email, password } = req.body;
         const user = await this.createUserUseCase.execute(email, password);
         res.status(201).json({
           id: user.id,
           email: user.email,
           status: user.status
         });
       } catch (error) {
         res.status(400).json({ error: error.message });
       }
     }
   }
   ```

## API Documentation

### API Structure
```
GET    /api/health         # Health check
POST   /api/users         # Create a new user
GET    /api/users/:id     # Get user by ID
PUT    /api/users/:id     # Update user
DELETE /api/users/:id     # Delete user
```

### Example Requests

**Create User**
```http
POST /api/users
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "email": "user@example.com",
  "status": "active",
  "createdAt": "2023-10-04T23:33:50.000Z"
}
```

## Development Workflow

1. **For Development**
   ```bash
   # Start the development server
   npm run dev
   ```

2. **For Production**
   ```bash
   # Build the application
   npm run build
   
   # Start the production server
   npm start
   ```

## Key Principles

1. **Dependency Rule**: Dependencies point inward (core has no dependencies)
   - Core → Nothing
   - App → Core
   - Infrastructure → Core, App

2. **Testability**: Core and App layers are framework-agnostic
3. **Maintainability**: Clear separation of concerns
4. **Flexibility**: Easy to change database or framework

## Best Practices

1. **Core Layer**:
   - Contains business rules only
   - No framework or infrastructure code
   - Pure TypeScript/JavaScript

2. **Application Layer**:
   - Orchestrates domain objects
   - Handles transactions
   - Maps between layers

3. **Infrastructure Layer**:
   - Implements interfaces from core
   - Handles database operations
   - Manages external services

4. **General**:
   - Use dependency injection
   - Write unit tests for core and app layers
   - Write integration tests for infrastructure
- `interfaces/http/controllers/` - HTTP request handlers
- `interfaces/http/middleware/` - HTTP middleware
- `interfaces/persistence/` - Database adapters

### Infrastructure (External Concerns)
- `infrastructure/config/` - Application configuration
- `infrastructure/database/` - Database connection and setup
- `infrastructure/logging/` - Logging configuration

## Key Principles

1. **Dependency Rule**: Dependencies point inward (domain has no dependencies)
2. **Testability**: Core logic is framework-agnostic
3. **Maintainability**: Clear separation of concerns
4. **Flexibility**: Easy to change external components

## Getting Started

1. Place your domain models in `domain/entities/`
2. Implement use cases in `application/use-cases/`
3. Create controllers in `interfaces/http/controllers/`
4. Configure external services in `infrastructure/`
