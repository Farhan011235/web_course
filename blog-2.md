# Architectural Control: The Four Pillars of OOP in TypeScript

## Introduction
As software systems expand, managing application state and complex business logic becomes increasingly difficult. Object-Oriented Programming (OOP) provides an intuitive paradigm to model real-world concepts into structured code components. When combined with TypeScript's powerful type layer, the four core pillars of OOP—Inheritance, Polymorphism, Abstraction, and Encapsulation—allow engineering teams to break down massive architectures into highly modular, decoupled, and reusable structures.

---

## Exploring the Four Pillars in TypeScript

### 1. Encapsulation (Protecting Internal State)
Encapsulation is the practice of restricting direct access to an object's internal components and forcing interactions to happen through clear, public methods. TypeScript implements this seamlessly using visibility modifiers: `public`, `protected`, and `private`.

```typescript
class BankAccount {
  private _balance: number = 0; // Completely hidden from the outside

  public deposit(amount: number): void {
    if (amount > 0) this._balance += amount;
  }

  public getBalance(): number {
    return this._balance; // Controlled read access
  }
}

1. Inheritance (Promoting Code Reuse)
Inheritance allows a new class (subclass) to acquire the properties and methods of an existing class (parent class). This prevents redundant definitions for overlapping data models.

class User {
  constructor(public username: string, public email: string) {}
}

// Student inherits all fields from User automatically
class Student extends User {
  constructor(username: string, email: string, public studentId: string) {
    super(username, email);
  }
}

2. Polymorphism (Dynamic Flexibility)
Polymorphism allows different classes to implement identical methods in unique ways. A single standard interface or parent reference can trigger varying operations depending on the specific runtime object.

class NotificationService {
  send(message: string): void {
    console.log(`Sending system alert: ${message}`);
  }
}

class EmailNotification extends NotificationService {
  override send(message: string): void {
    console.log(`Sending HTML Email: ${message}`);
  }
}

3. Abstraction (Hiding Complexity)
Abstraction filters out underlying runtime details, exposing only essential, high-level functionality. In TypeScript, this is achieved beautifully using abstract classes and interfaces to design blueprints.

abstract class PaymentProcessor {
  abstract processPayment(amount: number): void; // Blueprint
}

class StripeProcessor extends PaymentProcessor {
  processPayment(amount: number): void {
    // Hidden complex logic involving API keys, webhooks, and networks
    console.log(`Successfully charged $${amount} via Stripe.`);
  }
}

Conclusion
The four pillars of OOP offer a timeless structure for building clear mental models of software behavior. By utilizing TypeScript's compile-time tracking alongside class architecture, properties stay securely encapsulated, common logic is cleanly inherited, interfaces remain polymorphic, and underlying framework configurations are abstractly managed. Embracing these core principles guarantees that large enterprise codebases remain predictable, easily maintainable, and robust.