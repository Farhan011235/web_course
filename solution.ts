// Problem 1
function filterEvenNumbers(arr: number[]): number[] {
    return arr.filter((val: number) => val % 2 === 0);
  }
  
  // Problem 2
  function reverseString(str: string): string {
    let str1: string = "";
    for (let index = str.length - 1; index >= 0; index--) {
      str1 = str1 + str[index];
    }
    return str1;
  }
  
  // Problem 3
  type StringOrNumber = number | string;
  
  function checkType(val: StringOrNumber): string {
    if (typeof val === "string") {
      return "String";
    } else {
      return "Number";
    }
  }
  
  // Problem 4
  const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
    return obj[key];
  };
  
  // Problem 5
  interface Book {
    title: string;
    author: string;
    publishedYear: number;
  }
  
  const toggleReadStatus = (obj: Book): Book & { isRead: boolean } => {
    return {
      ...obj,
      isRead: true,
    };
  };
  
  // Problem 6
  class Person {
    name: string;
    age: number;
    constructor(val1: string, val2: number) {
      this.name = val1;
      this.age = val2;
    }
  }
  
  class Student extends Person {
    grade: string;
    constructor(val1: string, val2: number, val3: string) {
      super(val1, val2);
      this.grade = val3;
    }
    getDetails(): string {
      return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
  }
  
  // Problem 7
  const getIntersection = (arr1: number[], arr2: number[]): number[] => {
    return arr1.filter((val: number) => arr2.includes(val));
  };