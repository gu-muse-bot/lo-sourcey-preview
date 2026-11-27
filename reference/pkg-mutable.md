# mutable

## Filter

```go
func Filter[T any, Slice ~[]T](collection Slice, predicate func(item T) bool) Slice
```

Filter overwrites collection's underlying array with the elements that satisfy predicate, in their original order, and returns a slice header whose length is the number kept. Use FilterI if you need the element's index.

The caller's original slice variable still has its original length: only the returned slice has the new shorter length. Anything past that point in the original array is leftover from before the call (often duplicates of the last kept element). Either assign the result back, or re-slice with the returned length, if you want to discard the leftover. Play: [https://go.dev/play/p/0jY3Z0B7O\_5](https://go.dev/play/p/0jY3Z0B7O_5)

### Example: Filter

```go
{
	list := []int{1, 2, 3, 4}

	newList := Filter(list, func(nbr int) bool {
		return nbr%2 == 0
	})

	fmt.Printf("%v\n%v", list, newList)

}
```

Output:

```text
[2 4 3 4]
[2 4]
```

## FilterI

```go
func FilterI[T any, Slice ~[]T](collection Slice, predicate func(item T, index int) bool) Slice
```

FilterI is like Filter but passes the element's index to predicate as well. See Filter for the in-place semantics (the caller's original slice keeps its length; only the returned slice has the new shorter length).

### Example: FilterI

```go
{
	list := []int{1, 2, 3, 4}

	newList := Filter(list, func(nbr int) bool {
		return nbr%2 == 0
	})

	fmt.Printf("%v\n%v", list, newList)

}
```

Output:

```text
[2 4 3 4]
[2 4]
```

## Map

```go
func Map[T any, Slice ~[]T](collection Slice, transform func(item T) T)
```

Map applies transform to each element of collection in place. Use MapI if you need the element's index. Play: [https://go.dev/play/p/0jY3Z0B7O\_5](https://go.dev/play/p/0jY3Z0B7O_5)

### Example: Map

```go
{
	list := []int{1, 2, 3, 4}

	Map(list, func(nbr int) int {
		return nbr * 2
	})

	fmt.Printf("%v", list)

}
```

Output:

```text
[2 4 6 8]
```

## MapI

```go
func MapI[T any, Slice ~[]T](collection Slice, transform func(item T, index int) T)
```

MapI is like Map but passes the element's index to transform as well.

### Example: MapI

```go
{
	list := []int{1, 2, 3, 4}

	MapI(list, func(nbr, index int) int {
		return nbr * index
	})

	fmt.Printf("%v", list)

}
```

Output:

```text
[0 2 6 12]
```

## Reverse

```go
func Reverse[T any, Slice ~[]T](collection Slice)
```

Reverse reverses a slice so that the first element becomes the last, the second element becomes the second to last, and so on. Play: [https://go.dev/play/p/O-M5pmCRgzV](https://go.dev/play/p/O-M5pmCRgzV)

### Example: Reverse

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	Reverse(list)

	fmt.Printf("%v", list)

}
```

Output:

```text
[5 4 3 2 1 0]
```

## Shuffle

```go
func Shuffle[T any, Slice ~[]T](collection Slice)
```

Shuffle returns a slice of shuffled values. Uses the Fisher-Yates shuffle algorithm. Play: [https://go.dev/play/p/2xb3WdLjeSJ](https://go.dev/play/p/2xb3WdLjeSJ)

### Example: Shuffle

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	Shuffle(list)

	fmt.Printf("%v", list)
}
```
