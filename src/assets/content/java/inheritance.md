# Java Inheritance

Inheritance is a fundamental concept in Object-Oriented Programming that allows a class to inherit properties and methods from another class. It promotes code reuse and establishes a relationship between classes.

## Basic Inheritance

```java
// Parent class (superclass)
public class Animal {
    protected String name;
    protected int age;
    
    public Animal(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    public void eat() {
        System.out.println(name + " is eating");
    }
    
    public void sleep() {
        System.out.println(name + " is sleeping");
    }
}

// Child class (subclass)
public class Dog extends Animal {
    private String breed;
    
    public Dog(String name, int age, String breed) {
        super(name, age); // Call parent constructor
        this.breed = breed;
    }
    
    public void bark() {
        System.out.println(name + " says: Woof!");
    }
    
    // Method overriding
    @Override
    public void eat() {
        System.out.println(name + " the dog is eating dog food");
    }
}
```

## Using Inherited Classes

```java
public class Main {
    public static void main(String[] args) {
        Dog myDog = new Dog("Buddy", 3, "Golden Retriever");
        
        // Inherited methods
        myDog.eat();
        myDog.sleep();
        
        // Dog-specific method
        myDog.bark();
    }
}
```

## Key Concepts

### The `super` Keyword

- Calls the parent class constructor
- Accesses parent class methods and fields

```java
public class Cat extends Animal {
    public Cat(String name, int age) {
        super(name, age); // Call parent constructor
    }
    
    @Override
    public void eat() {
        super.eat(); // Call parent method
        System.out.println("Meow!");
    }
}
```

### Method Overriding

Child classes can provide specific implementations of methods defined in the parent class:

```java
@Override
public void eat() {
    System.out.println("Custom eating behavior");
}
```

### Access Modifiers

- **public**: Accessible from anywhere
- **protected**: Accessible within package and subclasses
- **private**: Not inherited, only accessible within the class
- **default**: Accessible within the same package

## Types of Inheritance

Java supports:
- **Single Inheritance**: One class extends one parent class
- **Multilevel Inheritance**: A → B → C (chain of inheritance)
- **Hierarchical Inheritance**: Multiple classes extend one parent

Java does NOT support multiple inheritance (one class extending multiple classes) to avoid complexity and ambiguity.

## The `final` Keyword

Prevents inheritance:

```java
public final class Constants {
    // This class cannot be extended
}
```

Prevents method overriding:

```java
public final void display() {
    // This method cannot be overridden
}
```
