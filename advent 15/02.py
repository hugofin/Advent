area, length = 0, 0

for line in open("02.txt"):
    [w, l, h] = list(map(int, line.split("x")))
    areas = []

    areas.append(2 * w * l)
    areas.append(2 * w * h)
    areas.append(2 * h * l)

    area += min(areas) // 2
    area += sum(areas)

    s1, s2 = sorted([w, l, h])[:2]

    length += w * l * h
    length += 2 * (s1 + s2)

print(area, length)
