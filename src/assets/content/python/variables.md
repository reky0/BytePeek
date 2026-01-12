# Python Variables

Variables in Python are used to store data values. Unlike other programming languages, Python has no command for declaring a variable - it is created the moment you first assign a value to it.

## Basic Variable Assignment

```python
x = 5
y = "Hello"
z = 3.14
```

## Variable Types

Python has several built-in data types:

- **int**: Integer numbers (e.g., 5, -10, 1000)
- **float**: Decimal numbers (e.g., 3.14, -0.5)
- **str**: Text strings (e.g., "hello", 'world')
- **bool**: Boolean values (True or False)
- **list**: Ordered collection (e.g., [1, 2, 3])
- **dict**: Key-value pairs (e.g., {"name": "John"})

## Dynamic Typing

Variables can change type after they have been set:

```python
x = 5       # x is int
x = "Hello" # x is now str
```

## Multiple Assignment

You can assign values to multiple variables in one line:

```python
x, y, z = 1, 2, 3
a = b = c = 0
```

## Naming Rules

- Variable names must start with a letter or underscore
- Can contain letters, numbers, and underscores
- Are case-sensitive (age, Age, and AGE are different)
- Cannot be Python keywords (like `if`, `for`, `while`)
