# Bash Variables

Variables in Bash are used to store data that can be referenced and manipulated throughout your scripts.

## Declaring Variables

Variables are created by assignment (no spaces around `=`):

```bash
name="John"
age=25
pi=3.14
```

## Using Variables

Reference variables with `$` or `${}`:

```bash
name="Alice"
echo $name           # Output: Alice
echo ${name}         # Output: Alice
echo "Hello, $name!" # Output: Hello, Alice!
```

## Variable Types

### String Variables

```bash
greeting="Hello"
message='Single quotes'
multiline="Line 1
Line 2"
```

### Integer Variables

```bash
count=10
sum=$((5 + 3))
product=$((4 * 5))
```

### Array Variables

```bash
# Index arrays
fruits=("apple" "banana" "cherry")
echo ${fruits[0]}      # Output: apple
echo ${fruits[@]}      # All elements

# Associative arrays
declare -A person
person[name]="John"
person[age]=30
echo ${person[name]}
```

## Special Variables

Bash has several built-in special variables:

| Variable | Description |
|----------|-------------|
| `$0` | Script name |
| `$1`, `$2`, ... | Script arguments |
| `$#` | Number of arguments |
| `$@` | All arguments as separate words |
| `$*` | All arguments as single word |
| `$$` | Process ID of current shell |
| `$?` | Exit status of last command |
| `$!` | Process ID of last background command |

### Example Usage

```bash
#!/bin/bash
echo "Script name: $0"
echo "First argument: $1"
echo "All arguments: $@"
echo "Number of arguments: $#"
```

## Environment Variables

View and set environment variables:

```bash
# View environment variables
echo $HOME
echo $PATH
echo $USER

# Set environment variable
export MY_VAR="value"

# Make available to child processes
export PATH="$PATH:/new/path"
```

## Command Substitution

Store command output in variables:

```bash
current_date=$(date)
files=$(ls *.txt)
user_count=$(who | wc -l)

echo "Today is $current_date"
```

## String Operations

### Length

```bash
name="Alice"
echo ${#name}  # Output: 5
```

### Substring

```bash
text="Hello World"
echo ${text:0:5}   # Output: Hello
echo ${text:6}     # Output: World
```

### Replace

```bash
text="Hello World"
echo ${text/World/Universe}  # Output: Hello Universe
```

### Default Values

```bash
# Use default if unset
echo ${name:-"Unknown"}

# Set default if unset
: ${port:=8080}

# Error if unset
echo ${required:?"Variable required is not set"}
```

## Read-Only Variables

```bash
readonly PI=3.14159
PI=3.14  # Error: PI is read-only
```

## Unsetting Variables

```bash
name="John"
unset name
echo $name  # Empty output
```

## Best Practices

1. **Quote variables**: Use `"$var"` to handle spaces
2. **Use meaningful names**: `user_count` not `uc`
3. **UPPERCASE for environment**: `PATH`, `HOME`
4. **lowercase for local**: `temp_file`, `counter`
5. **Use `${var}` for clarity**: Especially in strings

### Example

```bash
#!/bin/bash
# Good practice
file_name="data.txt"
backup_dir="/backup"

if [ -f "$file_name" ]; then
    cp "$file_name" "${backup_dir}/${file_name}.bak"
    echo "Backup created: ${backup_dir}/${file_name}.bak"
fi
```
