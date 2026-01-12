# Java Classes

Classes are the fundamental building blocks of object-oriented programming in Java. A class is a blueprint for creating objects that encapsulate data and behavior.

## Basic Class Structure

```java
public class Person {
    // Fields (instance variables)
    private String name;
    private int age;
    
    // Constructor
    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    // Methods
    public void introduce() {
        System.out.println("Hi, I'm " + name + " and I'm " + age + " years old.");
    }
    
    // Getters and Setters
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
}
```

## Creating Objects

```java
Person person1 = new Person("Alice", 25);
Person person2 = new Person("Bob", 30);

person1.introduce();  // Output: Hi, I'm Alice and I'm 25 years old.
```

## Access Modifiers

Java has four access levels:

- **public**: Accessible from anywhere
- **private**: Accessible only within the same class
- **protected**: Accessible within the same package and subclasses
- **default** (no modifier): Accessible within the same package

```java
public class Example {
    public int publicVar;
    private int privateVar;
    protected int protectedVar;
    int defaultVar;
}
```

## Static Members

Static members belong to the class rather than instances:

```java
public class Counter {
    private static int count = 0;
    
    public Counter() {
        count++;
    }
    
    public static int getCount() {
        return count;
    }
}

// Usage
Counter c1 = new Counter();
Counter c2 = new Counter();
System.out.println(Counter.getCount());  // Output: 2
```

## Inheritance

Classes can inherit from other classes:

```java
public class Animal {
    protected String name;
    
    public void makeSound() {
        System.out.println("Some sound");
    }
}

public class Dog extends Animal {
    @Override
    public void makeSound() {
        System.out.println("Woof!");
    }
    
    public void fetch() {
        System.out.println(name + " is fetching!");
    }
}
```

## Constructors

### Default Constructor

```java
public class Person {
    public Person() {
        // Default constructor
    }
}
```

### Parameterized Constructor

```java
public class Person {
    private String name;
    
    public Person(String name) {
        this.name = name;
    }
}
```

### Constructor Overloading

```java
public class Person {
    private String name;
    private int age;
    
    public Person() {
        this("Unknown", 0);
    }
    
    public Person(String name) {
        this(name, 0);
    }
    
    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
}
```

## The `this` Keyword

Refers to the current object:

```java
public class Person {
    private String name;
    
    public Person(String name) {
        this.name = name;  // Distinguish parameter from field
    }
    
    public Person getThis() {
        return this;       // Return current object
    }
}
```
