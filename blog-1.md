# Keeping Code DRY in TypeScript Using Pick and Omit Utility Types

## Introduction
One of the core tenets of writing high-quality software is the DRY principle: **Don't Repeat Yourself**. In large-scale TypeScript applications, we often design comprehensive master interfaces to model complex database schemas or API contracts. However, different application views or API endpoints frequently require smaller, specialized "slices" of those master models. Instead of manually duplicating code to create multiple fractured versions of similar interfaces, TypeScript provides powerful utility types like `Pick` and `Omit` to derive new shapes cleanly and efficiently.



## The Core Problem: Interface Duplication
Imagine we have a master `User` interface representing a record in our database:

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'student' | 'teacher';
  createdAt: Date;
}

1. Using 'Pick' for Explicit Subsets

The Pick<T, K> utility type constructs a brand new type by selecting a specific set of keys K from an existing type T. It acts like a surgical scalpel, pulling out exactly what you need.

// Keeps your code DRY by pointing directly to the master source
type PublicUserProfile = Pick<User, "name" | "email">;

2. Using 'Omit' for Excluding Properties
Conversely, the Omit<T, K> utility type constructs a type by picking all properties from T and then dropping the specific keys K you provide. This is ideal when you want almost everything except a few specific field

// Drops 'id' and 'createdAt', keeping all other properties synced
type UserCreationPayload = Omit<User, "id" | "createdAt">;

Conclusion
Manually maintaining overlapping, duplicate interfaces is a significant source of technical debt that can introduce silent bugs during refactoring. By leveraging Pick and Omit, you establish a strict single source of truth based on your master models. Your specialized type "slices" adapt automatically whenever the core business models evolve, keeping your TypeScript codebase exceptionally DRY, organized, and scalable.