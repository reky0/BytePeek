# Python Functions

Functions are reusable blocks of code that perform specific tasks. They help make code more organized, readable, and maintainable.

## Defining a Function

Use the `def` keyword to define a function:

```python
def greet():
    print("Hello, World!")

greet()  # Call the function
```

## Parameters and Arguments

Functions can accept input values:

```python
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")  # Output: Hello, Alice!
```

### Multiple Parameters

```python
def add(a, b):
    return a + b

result = add(5, 3)  # result = 8
```

### Default Parameters

```python
def greet(name, greeting="Hello"):
    print(f"{greeting}, {name}!")

greet("Bob")              # Output: Hello, Bob!
greet("Bob", "Hi")        # Output: Hi, Bob!
```

## Return Values

Functions can return values using the `return` keyword:

```python
def square(x):
    return x * x

result = square(5)  # result = 25
```

### Multiple Return Values

```python
def get_min_max(numbers):
    return min(numbers), max(numbers)

minimum, maximum = get_min_max([1, 5, 3, 9, 2])
```

## Lambda Functions

Small anonymous functions defined with `lambda`:

```python
square = lambda x: x * x
print(square(5))  # Output: 25

# Useful with map, filter, etc.
numbers = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x * x, numbers))
```

## Docstrings

Document your functions:

```python
def greet(name):
    """
    Greets a person with their name.
    
    Args:
        name (str): The name of the person to greet
    
    Returns:
        None
    """
    print(f"Hello, {name}!")
```
