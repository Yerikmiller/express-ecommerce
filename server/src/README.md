# Server Architecture (Clean/Hexagonal Architecture)

This directory follows Clean Architecture and Domain-Driven Design (DDD) principles to create a maintainable and testable codebase.

## Directory Structure

### Domain Layer (Core Business Logic)
- `domain/entities/` - Core business objects with identity
- `domain/value-objects/` - Immutable objects with no identity
- `domain/events/` - Domain events and handlers
- `domain/repositories/` - Repository interfaces (ports)
- `domain/services/` - Domain services for complex business logic

### Application Layer (Use Cases)
- `application/use-cases/` - Application-specific business rules

### Interface Adapters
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
