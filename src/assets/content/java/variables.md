# Java Variables

In Java, variables are containers for storing data values. Java is a statically-typed language, meaning you must declare the type of a variable before using it.

## Declaring Variables

```java
int x = 5;
String name = "John";
double pi = 3.14159;
boolean isActive = true;
```

## Primitive Data Types

Java has 8 primitive data types:

| Type | Size | Range | Example |
|------|------|-------|---------|
| byte | 1 byte | -128 to 127 | `byte b = 100;` |
| short | 2 bytes | -32,768 to 32,767 | `short s = 1000;` |
| int | 4 bytes | -2³¹ to 2³¹-1 | `int i = 100000;` |
| long | 8 bytes | -2⁶³ to 2⁶³-1 | `long l = 15000000000L;` |
| float | 4 bytes | ~7 decimal digits | `float f = 3.14f;` |
| double | 8 bytes | ~15 decimal digits | `double d = 3.14159;` |
| char | 2 bytes | Unicode character | `char c = 'A';` |
| boolean | 1 bit | true or false | `boolean b = true;` |

## Reference Types

Reference types refer to objects:

```java
String name = "John";
int[] numbers = {1, 2, 3, 4, 5};
ArrayList<String> list = new ArrayList<>();
```

## Variable Declaration Styles

### Single Declaration

```java
int x = 5;
```

### Multiple Declarations

```java
int x, y, z;
x = y = z = 10;
```

### Multiple Types

```java
int a = 5;
double b = 3.14;
String c = "Hello";
```

## Constants

Use `final` keyword for constants:

```java
final double PI = 3.14159;
final int MAX_SIZE = 100;
```

## Variable Scope

Variables have different scopes:

```java
public class Example {
    private int classVariable = 10;  // Class scope
    
    public void method() {
        int localVariable = 5;       // Method scope
        
        for (int i = 0; i < 5; i++) {
            int loopVariable = i;    // Loop scope
        }
    }
}
```

## Type Conversion

### Implicit (Widening)

```java
int x = 5;
double y = x;  // Automatic conversion
```

### Explicit (Narrowing)

```java
double x = 9.7;
int y = (int) x;  // Manual conversion, y = 9
```
