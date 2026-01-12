# Java Methods

Methods in Java are blocks of code that perform specific tasks. They are defined within classes and can be called to execute their code.

## Basic Method Structure

```java
public returnType methodName(parameters) {
    // method body
    return value; // if returnType is not void
}
```

## Method Example

```java
public class Calculator {
    // Method with return value
    public int add(int a, int b) {
        return a + b;
    }
    
    // Method without return value (void)
    public void printSum(int a, int b) {
        System.out.println("Sum: " + (a + b));
    }
    
    // Static method
    public static int multiply(int a, int b) {
        return a * b;
    }
}
```

## Method Types

- **Instance Methods**: Require an object to be called
- **Static Methods**: Can be called without creating an object
- **Void Methods**: Don't return a value
- **Return Methods**: Return a value of specified type

## Main Method

The main method is the entry point of any Java application:

```java
public static void main(String[] args) {
    System.out.println("Hello, World!");
}
```

## Method Overloading

You can have multiple methods with the same name but different parameters:

```java
public int add(int a, int b) {
    return a + b;
}

public double add(double a, double b) {
    return a + b;
}
```
