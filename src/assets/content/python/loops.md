# Python Loops

Loops in Python are used to execute a block of code repeatedly. Python has two main types of loops: `for` loops and `while` loops.

## For Loops

The `for` loop is used for iterating over a sequence (list, tuple, string, or range).

### Basic For Loop

```python
for i in range(5):
    print(i)  # Prints 0, 1, 2, 3, 4
```

### Iterating Over a List

```python
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)
```

### Iterating Over a String

```python
for char in "Python":
    print(char)
```

## While Loops

The `while` loop executes as long as a condition is true.

```python
count = 0
while count < 5:
    print(count)
    count += 1
```

## Loop Control Statements

### Break

Exits the loop prematurely:

```python
for i in range(10):
    if i == 5:
        break
    print(i)  # Prints 0-4
```

### Continue

Skips the current iteration:

```python
for i in range(5):
    if i == 2:
        continue
    print(i)  # Prints 0, 1, 3, 4
```

## Enumerate

Get both index and value when looping:

```python
fruits = ["apple", "banana", "cherry"]
for index, fruit in enumerate(fruits):
    print(f"{index}: {fruit}")
```
