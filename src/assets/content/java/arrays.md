# Java Arrays

Arrays in Java are containers that hold a fixed number of values of a single type. They are used to store multiple values in a single variable.

## Declaring Arrays

```java
// Declaration
int[] numbers;
String[] names;

// Initialization
numbers = new int[5];
names = new String[3];

// Declaration and initialization together
int[] scores = {95, 87, 92, 88, 90};
```

## Accessing Array Elements

Array elements are accessed using their index (starting from 0):

```java
int[] numbers = {10, 20, 30, 40, 50};
System.out.println(numbers[0]); // Output: 10
System.out.println(numbers[2]); // Output: 30

// Modifying elements
numbers[1] = 25;
```

## Array Length

Use the `length` property to get the size of an array:

```java
int[] numbers = {1, 2, 3, 4, 5};
System.out.println("Array length: " + numbers.length); // Output: 5
```

## Iterating Through Arrays

```java
int[] numbers = {1, 2, 3, 4, 5};

// Using for loop
for (int i = 0; i < numbers.length; i++) {
    System.out.println(numbers[i]);
}

// Using enhanced for loop
for (int num : numbers) {
    System.out.println(num);
}
```

## Multi-Dimensional Arrays

```java
// 2D array
int[][] matrix = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};

// Accessing elements
System.out.println(matrix[1][2]); // Output: 6

// Iterating through 2D array
for (int i = 0; i < matrix.length; i++) {
    for (int j = 0; j < matrix[i].length; j++) {
        System.out.print(matrix[i][j] + " ");
    }
    System.out.println();
}
```

## Common Array Operations

```java
import java.util.Arrays;

int[] numbers = {5, 2, 8, 1, 9};

// Sorting
Arrays.sort(numbers);

// Copying
int[] copy = Arrays.copyOf(numbers, numbers.length);

// Filling
Arrays.fill(numbers, 0);

// Converting to string
System.out.println(Arrays.toString(numbers));
```
