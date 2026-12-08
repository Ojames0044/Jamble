"""def multiply_or_sum(n):
  num1 = input('num1')
  num2 = input('num2')
  product = num1 * num2
  num_sum = num1 + num2
  if product <= 1000: 
  return product
  else:
   return num_sum

print('product is', product)
print('sum is', num_sum)"""


"""def multiply_or_sum(num1, num2):
  product = num1 * num2
  num_sum = num1 + num2
  if product >= 1000:
    return product
  else:
    return num_sum

result = multiply_or_sum(50, 300)
print('product is', result)

prev_num = 0
for i in range(10):
  sum = prev_num + i
  print(f"The previous number is {prev_num}, the current number is {i} and the sum is {sum}.")
  prev_num = i 

char = input('Character = ')
print(f'The Original word is {char}')
even_char = char[0::1]
for char in even_char:
  print (char) 


word = input('Input')
print(f'The original string is {word}')
size = len(word)
print('Printing only even index characters')
for i in range (0, size, 2):
  print('index[", i, "]', word[i])


a = 5
b = 6
a = b
b = a
print('a = ', a)
print('b = ', b) 

number = 7
factorial = 1
for i in range(1, number + 1):
  factorial = factorial * i
print(f"The factorial of {number} is {factorial}") 

fruits = ['apple', 'banana', 'cherry', 'date', 'elderberry']
target_index = 1
new_item = 'grape'
left_side = fruits[:target_index]
left_side.append(new_item)
final_list = left_side + fruits[target_index:]
print(final_list) 


vowels = "aeiou"
sentence = "Never create what it's going to destroy you"
count = 0
for char in sentence.lower():
  if char in vowels:
    count += 1
print(f"The number of vowels in the sentence is {count}") 

nums = [45, 2, 89, 12, 7]
min = min(nums)
max = max(nums)
print(f"The minimum number is {min} while the maximum number is {max}") 


data = [1, 2, 2, 2, 3, 3, 4, 5, 6, 6, 6, 6, 7, 8, 9, 9, 9]
new_data = set(data)
print("Unique List = ", list(new_data))




num_x = [22, 21, 34, 45, 23, 54, 22]
num_y = [10, 23, 90, 34, 23, 45, 54, 21]


def first_last(list):
  print("Given list ", list)
  first_num = list[0]
  last_num = list[-1]

  if first_num == last_num:
    return True
  else:
    return False
  
print("Result is ", first_last(num_x))
print("Result is ", first_last(num_y))

list = [10, 20, 30, 33, 45, 54, 55, 60]
for i in list:
  if list % 5 == 0:
    print("The number is divisible by 5")
  else:
    print("The number is not divisible by 5") 
    
number = 7562980
print("The given number:", number)

while number > 0:
  digit = number % 10
  number = number // 10
  print(digit, end="") 


for i in range(5, 0, -1):
  for j in range(0, i):
    print("*", end=" ")
  print("\n")

for num in range(1, 6):
  for i in range(num):
    print("*", end=" ")
  print("\n")

def exponent(base, exp):
  num = exp
  result = 1
  while num > 0:
    result = result * base
    num = num - 1 
  print(base, "raises to the power of", exp, "is ", result)
exponent(2, 4)"""

for i in range(0,10):
  for j in range(0,10) :
    print(i * j, end="\t")
  print(i, end="\n")