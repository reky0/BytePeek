# Bash Loops

Bash provides several ways to loop through commands, making it easy to automate repetitive tasks.

## For Loop

### Basic For Loop

```bash
for i in 1 2 3 4 5
do
    echo "Number: $i"
done
```

### Range Syntax

```bash
for i in {1..5}
do
    echo "Number: $i"
done

# With step
for i in {0..10..2}
do
    echo "Even number: $i"
done
```

### C-Style For Loop

```bash
for ((i=0; i<5; i++))
do
    echo "Index: $i"
done
```

### Looping Over Files

```bash
for file in *.txt
do
    echo "Processing: $file"
    cat "$file"
done
```

### Looping Over Command Output

```bash
for user in $(cat users.txt)
do
    echo "User: $user"
done
```

## While Loop

Executes as long as condition is true:

```bash
count=0
while [ $count -lt 5 ]
do
    echo "Count: $count"
    count=$((count + 1))
done
```

### Reading File Line by Line

```bash
while IFS= read -r line
do
    echo "Line: $line"
done < file.txt
```

### Infinite Loop

```bash
while true
do
    echo "Press Ctrl+C to stop"
    sleep 1
done
```

## Until Loop

Executes until condition becomes true:

```bash
count=0
until [ $count -ge 5 ]
do
    echo "Count: $count"
    count=$((count + 1))
done
```

## Loop Control

### Break

Exit the loop:

```bash
for i in {1..10}
do
    if [ $i -eq 5 ]; then
        break
    fi
    echo $i
done
```

### Continue

Skip to next iteration:

```bash
for i in {1..5}
do
    if [ $i -eq 3 ]; then
        continue
    fi
    echo $i
done
```

## Select Loop

Create simple menus:

```bash
select option in "Option 1" "Option 2" "Quit"
do
    case $option in
        "Option 1")
            echo "You selected option 1"
            ;;
        "Option 2")
            echo "You selected option 2"
            ;;
        "Quit")
            break
            ;;
    esac
done
```

## Practical Examples

### Process Multiple Files

```bash
for file in *.log
do
    echo "Processing $file..."
    gzip "$file"
    echo "Compressed to ${file}.gz"
done
```

### Batch Rename

```bash
counter=1
for file in *.jpg
do
    mv "$file" "image_${counter}.jpg"
    counter=$((counter + 1))
done
```

### Monitor System

```bash
while true
do
    clear
    echo "System Status - $(date)"
    echo "-------------------"
    uptime
    free -h
    sleep 5
done
```
