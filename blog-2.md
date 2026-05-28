# Why `unknown` is Safer Than `any` in TypeScript

## Introduction
When writing TypeScript, you often deal with unpredictable data. While it is tempting to use the `any` type, it is considered a "type safety hole". Using `unknown` is a much safer choice for handling unpredictable data.

## Understanding the Difference and Type Narrowing
The `any` type completely turns off TypeScript's type-checking rules. This means you can do anything with the variable, which can lead to runtime crashes if the data isn't what you expect. 

The `unknown` type is safer because it represents a value that could be anything, but forces you to check its type before you can use it. This checking process is called type narrowing. 

Here is an example of type narrowing:
```typescript
function handleData(data: unknown) {
  // We cannot do data.toUpperCase() here, it will cause a TypeScript error.
  
  // Type Narrowing: We check if it is a string first
  if (typeof data === "string") {
    // Now TypeScript knows 'data' is definitely a string
    console.log(data.toUpperCase()); 
  }
}

Conclusion
Using any defeats the purpose of using TypeScript. By using unknown and applying type narrowing, you ensure your application safely handles unpredictable data without sacrificing TypeScript's powerful compile-time checks.