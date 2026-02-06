
import os

file_path = '/root/my-website/dashboard.html'
backup_path = '/root/my-website/dashboard.html.bak'

# Read the file
with open(file_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

print(f"Total lines read: {len(lines)}")

# Define cut points (1-based index in mind, converted to 0-based)
# Keep 1 to 1840 -> lines[0:1840]
# Junks starts 1841 -> index 1840
# function toggleDept is at line 4362 -> index 4361
# We want to keep FROM line 4362 onwards.

# Let's verify start point content
print(f"Line 1840 content: {lines[1839]}") # Should be // ID-Based Toggle Function (Robust)
print(f"Line 1841 content: {lines[1840]}") # Should be junk or blank

# Find exact start of toggleDept to be safe
start_junk_index = 1840 # After line 1840
end_junk_index = -1

for i, line in enumerate(lines):
    if "function toggleDept(listId, element)" in line:
        end_junk_index = i
        print(f"Found toggleDept at line {i+1}")
        break

if end_junk_index == -1:
    print("Error: Could not find toggleDept function")
    exit(1)

# Construct new content
# Keep 0 to start_junk_index (exclusive of junk)
part1 = lines[:start_junk_index] 
# Keep end_junk_index to end
part2 = lines[end_junk_index:]

new_content = part1 + part2

print(f"New line count: {len(new_content)}")

# Backup
with open(backup_path, 'w', encoding='utf-8') as f:
    f.writelines(lines)
print("Backup created.")

# Write
with open(file_path, 'w', encoding='utf-8') as f:
    f.writelines(new_content)
print("File fixed successfully.")
