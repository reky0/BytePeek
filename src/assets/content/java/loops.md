# Java Loops

Loops in Java are used to execute a block of code repeatedly. Java provides several types of loops for different scenarios.

## For Loop

The for loop is used when you know how many times you want to repeat a block of code:

```java
for (int i = 0; i < 5; i++) {
    System.out.println("Iteration: " + i);
}
```

## While Loop

The while loop repeats as long as a condition is true:

```java
int count = 0;
while (count < 5) {
    System.out.println("Count: " + count);
    count++;
}
```

## Do-While Loop

Similar to while, but executes at least once before checking the condition:

```java
int num = 0;
do {
    System.out.println("Number: " + num);
    num++;
} while (num < 5);
```

## Enhanced For Loop (For-Each)

Used to iterate through arrays or collections:

```java
int[] numbers = {1, 2, 3, 4, 5};
for (int number : numbers) {
    System.out.println(number);
}
```

## Loop Control Statements

- **break**: Exits the loop immediately
- **continue**: Skips the current iteration

```java
for (int i = 0; i < 10; i++) {
    if (i == 5) {
        break; // Exit loop when i is 5
    }
    if (i % 2 == 0) {
        continue; // Skip even numbers
    }
    System.out.println(i);
}
```
