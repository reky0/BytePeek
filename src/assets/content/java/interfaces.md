# Java Interfaces

An interface in Java is a reference type that defines a contract for classes. It contains abstract methods (without implementation) that must be implemented by any class that implements the interface.

## Defining an Interface

```java
public interface Drawable {
    // Abstract method (implicitly public and abstract)
    void draw();
    
    // Default method (Java 8+)
    default void display() {
        System.out.println("Displaying drawable object");
    }
    
    // Static method (Java 8+)
    static void info() {
        System.out.println("This is a Drawable interface");
    }
    
    // Constant (implicitly public, static, and final)
    int MAX_SIZE = 100;
}
```

## Implementing an Interface

```java
public class Circle implements Drawable {
    private double radius;
    
    public Circle(double radius) {
        this.radius = radius;
    }
    
    // Must implement all abstract methods
    @Override
    public void draw() {
        System.out.println("Drawing a circle with radius: " + radius);
    }
}

public class Rectangle implements Drawable {
    private double width;
    private double height;
    
    public Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }
    
    @Override
    public void draw() {
        System.out.println("Drawing a rectangle: " + width + " x " + height);
    }
}
```

## Using Interfaces

```java
public class Main {
    public static void main(String[] args) {
        Drawable circle = new Circle(5.0);
        Drawable rectangle = new Rectangle(10.0, 20.0);
        
        circle.draw();
        rectangle.draw();
        
        // Using default method
        circle.display();
        
        // Using static method
        Drawable.info();
    }
}
```

## Multiple Interfaces

A class can implement multiple interfaces:

```java
public interface Movable {
    void move(int x, int y);
}

public interface Resizable {
    void resize(double scale);
}

public class Shape implements Drawable, Movable, Resizable {
    @Override
    public void draw() {
        System.out.println("Drawing shape");
    }
    
    @Override
    public void move(int x, int y) {
        System.out.println("Moving to: " + x + ", " + y);
    }
    
    @Override
    public void resize(double scale) {
        System.out.println("Resizing by factor: " + scale);
    }
}
```

## Interface Inheritance

Interfaces can extend other interfaces:

```java
public interface Printable {
    void print();
}

public interface Advanced extends Printable, Drawable {
    void advancedFeature();
}
```

## Functional Interfaces

Interfaces with a single abstract method (used for lambda expressions):

```java
@FunctionalInterface
public interface Calculator {
    int calculate(int a, int b);
}

// Usage with lambda
Calculator add = (a, b) -> a + b;
Calculator multiply = (a, b) -> a * b;

System.out.println(add.calculate(5, 3));      // Output: 8
System.out.println(multiply.calculate(5, 3)); // Output: 15
```

## Key Points

- All methods in an interface are implicitly **public**
- All fields in an interface are implicitly **public**, **static**, and **final**
- Interfaces cannot have constructors
- Interfaces cannot be instantiated
- A class uses the `implements` keyword to implement an interface
- Interfaces support multiple inheritance
