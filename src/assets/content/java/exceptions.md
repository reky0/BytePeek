# Java Exception Handling

Exception handling in Java is a mechanism to handle runtime errors, allowing the program to continue execution or terminate gracefully.

## Try-Catch Block

The basic structure for handling exceptions:

```java
try {
    // Code that might throw an exception
    int result = 10 / 0;
} catch (ArithmeticException e) {
    // Handle the exception
    System.out.println("Error: Cannot divide by zero");
    System.out.println("Message: " + e.getMessage());
}
```

## Multiple Catch Blocks

Handle different types of exceptions:

```java
try {
    int[] numbers = {1, 2, 3};
    System.out.println(numbers[5]);
    int result = 10 / 0;
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Array index error: " + e.getMessage());
} catch (ArithmeticException e) {
    System.out.println("Arithmetic error: " + e.getMessage());
} catch (Exception e) {
    System.out.println("General error: " + e.getMessage());
}
```

## Finally Block

Code that always executes, regardless of whether an exception occurred:

```java
FileReader file = null;
try {
    file = new FileReader("data.txt");
    // Read from file
} catch (IOException e) {
    System.out.println("Error reading file: " + e.getMessage());
} finally {
    // Always executes - good for cleanup
    if (file != null) {
        try {
            file.close();
        } catch (IOException e) {
            System.out.println("Error closing file");
        }
    }
}
```

## Try-With-Resources

Automatically closes resources (Java 7+):

```java
try (FileReader file = new FileReader("data.txt");
     BufferedReader reader = new BufferedReader(file)) {
    String line = reader.readLine();
    System.out.println(line);
} catch (IOException e) {
    System.out.println("Error: " + e.getMessage());
}
// Resources are automatically closed
```

## Throwing Exceptions

You can throw exceptions manually:

```java
public void validateAge(int age) {
    if (age < 0) {
        throw new IllegalArgumentException("Age cannot be negative");
    }
    if (age < 18) {
        throw new IllegalArgumentException("Must be 18 or older");
    }
}
```

## Custom Exceptions

Create your own exception classes:

```java
public class InvalidAccountException extends Exception {
    public InvalidAccountException(String message) {
        super(message);
    }
}

public class BankAccount {
    public void withdraw(double amount) throws InvalidAccountException {
        if (amount < 0) {
            throw new InvalidAccountException("Amount cannot be negative");
        }
        // Process withdrawal
    }
}
```

## Throws Keyword

Declare that a method might throw exceptions:

```java
public void readFile(String filename) throws IOException {
    FileReader file = new FileReader(filename);
    // Read file
}

// Caller must handle the exception
public void processFile() {
    try {
        readFile("data.txt");
    } catch (IOException e) {
        System.out.println("Error: " + e.getMessage());
    }
}
```

## Exception Hierarchy

- **Throwable**: Base class for all exceptions
  - **Error**: Serious problems (OutOfMemoryError, StackOverflowError)
  - **Exception**: Recoverable problems
    - **RuntimeException**: Unchecked exceptions (NullPointerException, ArrayIndexOutOfBoundsException)
    - **IOException**, **SQLException**, etc.: Checked exceptions

## Checked vs Unchecked Exceptions

**Checked Exceptions**: Must be handled or declared
```java
public void method() throws IOException {
    // Must handle IOException
}
```

**Unchecked Exceptions**: Don't need to be declared
```java
public void method() {
    // Can throw NullPointerException without declaring
}
```

## Best Practices

- Catch specific exceptions before general ones
- Don't catch exceptions you can't handle
- Always clean up resources in finally block or use try-with-resources
- Provide meaningful error messages
- Don't use exceptions for control flow
- Log exceptions appropriately
