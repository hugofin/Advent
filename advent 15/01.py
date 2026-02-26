floor = 0

for line in open("01.txt"):
    for pos, bracket in enumerate(line):
        if bracket == "(":
            floor += 1
        elif bracket == ")":
            floor -= 1

        if (floor == -1):
            print(f'part 2{pos + 1}')

print(f'part 2{floor}')
