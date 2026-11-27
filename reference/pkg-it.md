# it

## Assign

```go
func Assign[K comparable, V any, Map ~map[K]V](maps ...iter.Seq[Map]) Map
```

Assign merges multiple sequences of maps from left to right. Play: [https://go.dev/play/p/lwngaIFkFAg](https://go.dev/play/p/lwngaIFkFAg)

### Example: Assign

```go
{
	result := Assign(values(
		map[string]int{"a": 1, "b": 2},
		map[string]int{"b": 3, "c": 4},
	))

	fmt.Printf("%v %v %v %v", len(result), result["a"], result["b"], result["c"])

}
```

Output:

```text
3 1 3 4
```

## Associate

```go
func Associate[T any, K comparable, V any](collection iter.Seq[T], transform func(item T) (K, V)) map[K]V
```

Associate returns a map containing key-value pairs provided by transform function applied to elements of the given sequence. If any of two pairs have the same key the last one gets added to the map. The order of keys in returned map is not specified and is not guaranteed to be the same from the original sequence. Will iterate through the entire sequence. Play: [https://go.dev/play/p/ayCImLr\_4im](https://go.dev/play/p/ayCImLr_4im)

## AssociateI

```go
func AssociateI[T any, K comparable, V any](collection iter.Seq[T], transform func(item T, index int) (K, V)) map[K]V
```

AssociateI returns a map containing key-value pairs provided by transform function applied to elements of the given sequence. If any of two pairs have the same key the last one gets added to the map. The order of keys in returned map is not specified and is not guaranteed to be the same from the original sequence. Will iterate through the entire sequence. Play: [https://go.dev/play/p/5CwPTPz-zb](https://go.dev/play/p/5CwPTPz-zb)

## Buffer

```go
func Buffer[T any](seq iter.Seq[T], size int) iter.Seq[[]T]
```

Buffer returns a sequence of slices, each containing up to size items read from the channel. The last slice may be smaller if the channel closes before filling the buffer. Play: [https://go.dev/play/p/zDZdcCA20ut](https://go.dev/play/p/zDZdcCA20ut)

## ChannelToSeq

```go
func ChannelToSeq[T any](ch <-chan T) iter.Seq[T]
```

ChannelToSeq returns a sequence built from channels items. Blocks until channel closes. Play: [https://go.dev/play/p/IXqSs2Ooqpm](https://go.dev/play/p/IXqSs2Ooqpm)

## Chunk

```go
func Chunk[T any](collection iter.Seq[T], size int) iter.Seq[[]T]
```

Chunk returns a sequence of elements split into groups of length size. If the sequence can't be split evenly, the final chunk will be the remaining elements. Play: [https://go.dev/play/p/qo8esZ\_L60Q](https://go.dev/play/p/qo8esZ_L60Q)

### Example: Chunk

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4})

	result := Chunk(list, 2)

	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
[0 1]
[2 3]
[4]
```

## ChunkEntries

```go
func ChunkEntries[K comparable, V any](m map[K]V, size int) iter.Seq[map[K]V]
```

ChunkEntries splits a map into a sequence of elements in groups of length equal to its size. If the map cannot be split evenly, the final chunk will contain the remaining elements. Play: [https://go.dev/play/p/xtX-so65kDp](https://go.dev/play/p/xtX-so65kDp)

### Example: ChunkEntries

```go
{
	result := ChunkEntries(
		map[string]int{
			"a": 1,
			"b": 2,
			"c": 3,
			"d": 4,
			"e": 5,
		},
		3,
	)

	for r := range result {
		fmt.Printf("%d\n", len(r))
	}

}
```

Output:

```text
3
2
```

## ChunkString

```go
func ChunkString[T ~string](str T, size int) iter.Seq[T]
```

ChunkString returns a sequence of strings split into groups of length size. If the string can't be split evenly, the final chunk will be the remaining characters. Play: [https://go.dev/play/p/Bcc5ixTQQoQ](https://go.dev/play/p/Bcc5ixTQQoQ)

Note: it.ChunkString and it.Chunk functions behave inconsistently for empty input: it.ChunkString("", n) returns \[""] instead of \[]. See [https://github.com/samber/lo/issues/788](https://github.com/samber/lo/issues/788)

### Example: ChunkString

```go
{
	result1 := ChunkString("123456", 2)
	result2 := ChunkString("1234567", 2)
	result3 := ChunkString("", 2)
	result4 := ChunkString("1", 2)

	fmt.Printf("%v\n", slices.Collect(result1))
	fmt.Printf("%v\n", slices.Collect(result2))
	fmt.Printf("%v\n", slices.Collect(result3))
	fmt.Printf("%v\n", slices.Collect(result4))

}
```

Output:

```text
[12 34 56]
[12 34 56 7]
[]
[1]
```

## CoalesceSeq

```go
func CoalesceSeq[T any](v ...iter.Seq[T]) (iter.Seq[T], bool)
```

CoalesceSeq returns the first non-empty sequence. Will iterate through each sub-sequence at most once. Play: [https://go.dev/play/p/wep4z2KJLCO](https://go.dev/play/p/wep4z2KJLCO)

## CoalesceSeqOrEmpty

```go
func CoalesceSeqOrEmpty[T any](v ...iter.Seq[T]) iter.Seq[T]
```

CoalesceSeqOrEmpty returns the first non-empty sequence. Will iterate through each sub-sequence at most once. Play: [https://go.dev/play/p/3KZPAFRQr8B](https://go.dev/play/p/3KZPAFRQr8B)

## Compact

```go
func Compact[T comparable, I ~func(func(T) bool)](collection I) I
```

Compact returns a sequence of all non-zero elements. Play: [https://go.dev/play/p/R\_xT99w2QaU](https://go.dev/play/p/R_xT99w2QaU)

### Example: Compact

```go
{
	list := slices.Values([]string{"", "foo", "", "bar", ""})

	result := Compact(list)

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[foo bar]
```

## Concat

```go
func Concat[T any, I ~func(func(T) bool)](collection ...I) I
```

Concat returns a sequence of all the elements in iterators. Concat conserves the order of the elements. Play: [https://go.dev/play/p/Fa0u7xT2JOR](https://go.dev/play/p/Fa0u7xT2JOR)

### Example: Concat

```go
{
	list1 := slices.Values([]int{0, 1, 2})
	list2 := slices.Values([]int{3, 4, 5})
	list3 := slices.Values([]int{6, 7, 8})

	result := Concat(list1, list2, list3)

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[0 1 2 3 4 5 6 7 8]
```

## Contains

```go
func Contains[T comparable](collection iter.Seq[T], element T) bool
```

Contains returns true if an element is present in a collection. Will iterate through the entire sequence if element is not found. Play: [https://go.dev/play/p/1edj7hH3TS2](https://go.dev/play/p/1edj7hH3TS2)

## ContainsBy

```go
func ContainsBy[T any](collection iter.Seq[T], predicate func(item T) bool) bool
```

ContainsBy returns true if predicate function return true. Will iterate through the entire sequence if predicate never returns true.

## Count

```go
func Count[T comparable](collection iter.Seq[T], value T) int
```

Count counts the number of elements in the collection that equal value. Will iterate through the entire sequence. Play: [https://go.dev/play/p/UcJ-6cANwfY](https://go.dev/play/p/UcJ-6cANwfY)

### Example: Count

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4, 5, 0, 1, 2, 3})

	result := Count(list, 2)

	fmt.Printf("%v", result)

}
```

Output:

```text
2
```

## CountBy

```go
func CountBy[T any](collection iter.Seq[T], predicate func(item T) bool) int
```

CountBy counts the number of elements in the collection for which predicate is true. Will iterate through the entire sequence. Play: [https://go.dev/play/p/m6G0o3huCOG](https://go.dev/play/p/m6G0o3huCOG)

### Example: CountBy

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4, 5, 0, 1, 2, 3})

	result := CountBy(list, func(i int) bool {
		return i < 4
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
8
```

## CountValues

```go
func CountValues[T comparable](collection iter.Seq[T]) map[T]int
```

CountValues counts the number of each element in the collection. Will iterate through the entire sequence. Play: [https://go.dev/play/p/PPBT4Fp-V3B](https://go.dev/play/p/PPBT4Fp-V3B)

### Example: CountValues

```go
{
	result1 := CountValues(slices.Values([]int{}))
	result2 := CountValues(slices.Values([]int{1, 2}))
	result3 := CountValues(slices.Values([]int{1, 2, 2}))
	result4 := CountValues(slices.Values([]string{"foo", "bar", ""}))
	result5 := CountValues(slices.Values([]string{"foo", "bar", "bar"}))

	fmt.Printf("%v\n", result1)
	fmt.Printf("%v\n", result2)
	fmt.Printf("%v\n", result3)
	fmt.Printf("%v\n", result4)
	fmt.Printf("%v\n", result5)

}
```

Output:

```text
map[]
map[1:1 2:1]
map[1:1 2:2]
map[:1 bar:1 foo:1]
map[bar:2 foo:1]
```

## CountValuesBy

```go
func CountValuesBy[T any, U comparable](collection iter.Seq[T], transform func(item T) U) map[U]int
```

CountValuesBy counts the number of each element returned from transform function. Is equivalent to chaining Map and CountValues. Will iterate through the entire sequence. Play: [https://go.dev/play/p/gnr\_MPhYCHX](https://go.dev/play/p/gnr_MPhYCHX)

### Example: CountValuesBy

```go
{
	isEven := func(v int) bool {
		return v%2 == 0
	}

	result1 := CountValuesBy(slices.Values([]int{}), isEven)
	result2 := CountValuesBy(slices.Values([]int{1, 2}), isEven)
	result3 := CountValuesBy(slices.Values([]int{1, 2, 2}), isEven)

	length := func(v string) int {
		return len(v)
	}

	result4 := CountValuesBy(slices.Values([]string{"foo", "bar", ""}), length)
	result5 := CountValuesBy(slices.Values([]string{"foo", "bar", "bar"}), length)

	fmt.Printf("%v\n", result1)
	fmt.Printf("%v\n", result2)
	fmt.Printf("%v\n", result3)
	fmt.Printf("%v\n", result4)
	fmt.Printf("%v\n", result5)

}
```

Output:

```text
map[]
map[false:1 true:1]
map[false:1 true:2]
map[0:1 3:2]
map[3:3]
```

## CrossJoin2

```go
func CrossJoin2[A, B any](listA iter.Seq[A], listB iter.Seq[B]) iter.Seq[lo.Tuple2[A, B]]
```

CrossJoin2 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/OFe8xjZFjWU](https://go.dev/play/p/OFe8xjZFjWU)

### Example: CrossJoin2

```go
{
	result := CrossJoin2(values("a", "b"), values(1, 2, 3, 4))
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
{a 1}
{a 2}
{a 3}
{a 4}
{b 1}
{b 2}
{b 3}
{b 4}
```

## CrossJoin3

```go
func CrossJoin3[A, B, C any](listA iter.Seq[A], listB iter.Seq[B], listC iter.Seq[C]) iter.Seq[lo.Tuple3[A, B, C]]
```

CrossJoin3 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/0XrQKOk-vw](https://go.dev/play/p/0XrQKOk-vw)

### Example: CrossJoin3

```go
{
	result := CrossJoin3(values("a", "b"), values(1, 2, 3, 4), values(true, false))
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
{a 1 true}
{a 1 false}
{a 2 true}
{a 2 false}
{a 3 true}
{a 3 false}
{a 4 true}
{a 4 false}
{b 1 true}
{b 1 false}
{b 2 true}
{b 2 false}
{b 3 true}
{b 3 false}
{b 4 true}
{b 4 false}
```

## CrossJoin4

```go
func CrossJoin4[A, B, C, D any](listA iter.Seq[A], listB iter.Seq[B], listC iter.Seq[C], listD iter.Seq[D]) iter.Seq[lo.Tuple4[A, B, C, D]]
```

CrossJoin4 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/1SmFJ5-zr](https://go.dev/play/p/1SmFJ5-zr)

### Example: CrossJoin4

```go
{
	result := CrossJoin4(values("a", "b"), values(1, 2, 3, 4), values(true, false), values(foo{bar: "bar"}))
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
{a 1 true {bar}}
{a 1 false {bar}}
{a 2 true {bar}}
{a 2 false {bar}}
{a 3 true {bar}}
{a 3 false {bar}}
{a 4 true {bar}}
{a 4 false {bar}}
{b 1 true {bar}}
{b 1 false {bar}}
{b 2 true {bar}}
{b 2 false {bar}}
{b 3 true {bar}}
{b 3 false {bar}}
{b 4 true {bar}}
{b 4 false {bar}}
```

## CrossJoin5

```go
func CrossJoin5[A, B, C, D, E any](listA iter.Seq[A], listB iter.Seq[B], listC iter.Seq[C], listD iter.Seq[D], listE iter.Seq[E]) iter.Seq[lo.Tuple5[A, B, C, D, E]]
```

CrossJoin5 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/2TnGK6-zs](https://go.dev/play/p/2TnGK6-zs)

### Example: CrossJoin5

```go
{
	result := CrossJoin5(values("a", "b"), values(1, 2, 3, 4), values(true, false), values(foo{bar: "bar"}), values(4.2))
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
{a 1 true {bar} 4.2}
{a 1 false {bar} 4.2}
{a 2 true {bar} 4.2}
{a 2 false {bar} 4.2}
{a 3 true {bar} 4.2}
{a 3 false {bar} 4.2}
{a 4 true {bar} 4.2}
{a 4 false {bar} 4.2}
{b 1 true {bar} 4.2}
{b 1 false {bar} 4.2}
{b 2 true {bar} 4.2}
{b 2 false {bar} 4.2}
{b 3 true {bar} 4.2}
{b 3 false {bar} 4.2}
{b 4 true {bar} 4.2}
{b 4 false {bar} 4.2}
```

## CrossJoin6

```go
func CrossJoin6[A, B, C, D, E, F any](listA iter.Seq[A], listB iter.Seq[B], listC iter.Seq[C], listD iter.Seq[D], listE iter.Seq[E], listF iter.Seq[F]) iter.Seq[lo.Tuple6[A, B, C, D, E, F]]
```

CrossJoin6 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/3UoHL7-zt](https://go.dev/play/p/3UoHL7-zt)

### Example: CrossJoin6

```go
{
	result := CrossJoin6(values("a", "b"), values(1, 2, 3, 4), values(true, false), values(foo{bar: "bar"}), values(4.2), values("plop"))
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
{a 1 true {bar} 4.2 plop}
{a 1 false {bar} 4.2 plop}
{a 2 true {bar} 4.2 plop}
{a 2 false {bar} 4.2 plop}
{a 3 true {bar} 4.2 plop}
{a 3 false {bar} 4.2 plop}
{a 4 true {bar} 4.2 plop}
{a 4 false {bar} 4.2 plop}
{b 1 true {bar} 4.2 plop}
{b 1 false {bar} 4.2 plop}
{b 2 true {bar} 4.2 plop}
{b 2 false {bar} 4.2 plop}
{b 3 true {bar} 4.2 plop}
{b 3 false {bar} 4.2 plop}
{b 4 true {bar} 4.2 plop}
{b 4 false {bar} 4.2 plop}
```

## CrossJoin7

```go
func CrossJoin7[A, B, C, D, E, F, G any](listA iter.Seq[A], listB iter.Seq[B], listC iter.Seq[C], listD iter.Seq[D], listE iter.Seq[E], listF iter.Seq[F], listG iter.Seq[G]) iter.Seq[lo.Tuple7[A, B, C, D, E, F, G]]
```

CrossJoin7 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/4VpIM8-zu](https://go.dev/play/p/4VpIM8-zu)

### Example: CrossJoin7

```go
{
	result := CrossJoin7(values("a", "b"), values(1, 2, 3, 4), values(true, false), values(foo{bar: "bar"}), values(4.2), values("plop"), values(false))
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
{a 1 true {bar} 4.2 plop false}
{a 1 false {bar} 4.2 plop false}
{a 2 true {bar} 4.2 plop false}
{a 2 false {bar} 4.2 plop false}
{a 3 true {bar} 4.2 plop false}
{a 3 false {bar} 4.2 plop false}
{a 4 true {bar} 4.2 plop false}
{a 4 false {bar} 4.2 plop false}
{b 1 true {bar} 4.2 plop false}
{b 1 false {bar} 4.2 plop false}
{b 2 true {bar} 4.2 plop false}
{b 2 false {bar} 4.2 plop false}
{b 3 true {bar} 4.2 plop false}
{b 3 false {bar} 4.2 plop false}
{b 4 true {bar} 4.2 plop false}
{b 4 false {bar} 4.2 plop false}
```

## CrossJoin8

```go
func CrossJoin8[A, B, C, D, E, F, G, H any](listA iter.Seq[A], listB iter.Seq[B], listC iter.Seq[C], listD iter.Seq[D], listE iter.Seq[E], listF iter.Seq[F], listG iter.Seq[G], listH iter.Seq[H]) iter.Seq[lo.Tuple8[A, B, C, D, E, F, G, H]]
```

CrossJoin8 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/5WqJN9-zv](https://go.dev/play/p/5WqJN9-zv)

### Example: CrossJoin8

```go
{
	result := CrossJoin8(values("a", "b"), values(1, 2, 3, 4), values(true, false), values(foo{bar: "bar"}), values(4.2), values("plop"), values(false), values(42))
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
{a 1 true {bar} 4.2 plop false 42}
{a 1 false {bar} 4.2 plop false 42}
{a 2 true {bar} 4.2 plop false 42}
{a 2 false {bar} 4.2 plop false 42}
{a 3 true {bar} 4.2 plop false 42}
{a 3 false {bar} 4.2 plop false 42}
{a 4 true {bar} 4.2 plop false 42}
{a 4 false {bar} 4.2 plop false 42}
{b 1 true {bar} 4.2 plop false 42}
{b 1 false {bar} 4.2 plop false 42}
{b 2 true {bar} 4.2 plop false 42}
{b 2 false {bar} 4.2 plop false 42}
{b 3 true {bar} 4.2 plop false 42}
{b 3 false {bar} 4.2 plop false 42}
{b 4 true {bar} 4.2 plop false 42}
{b 4 false {bar} 4.2 plop false 42}
```

## CrossJoin9

```go
func CrossJoin9[A, B, C, D, E, F, G, H, I any](listA iter.Seq[A], listB iter.Seq[B], listC iter.Seq[C], listD iter.Seq[D], listE iter.Seq[E], listF iter.Seq[F], listG iter.Seq[G], listH iter.Seq[H], listI iter.Seq[I]) iter.Seq[lo.Tuple9[A, B, C, D, E, F, G, H, I]]
```

CrossJoin9 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/6XrKO0-zw](https://go.dev/play/p/6XrKO0-zw)

### Example: CrossJoin9

```go
{
	result := CrossJoin9(values("a", "b"), values(1, 2, 3, 4), values(true, false), values(foo{bar: "bar"}), values(4.2), values("plop"), values(false), values(42), values("hello world"))
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
{a 1 true {bar} 4.2 plop false 42 hello world}
{a 1 false {bar} 4.2 plop false 42 hello world}
{a 2 true {bar} 4.2 plop false 42 hello world}
{a 2 false {bar} 4.2 plop false 42 hello world}
{a 3 true {bar} 4.2 plop false 42 hello world}
{a 3 false {bar} 4.2 plop false 42 hello world}
{a 4 true {bar} 4.2 plop false 42 hello world}
{a 4 false {bar} 4.2 plop false 42 hello world}
{b 1 true {bar} 4.2 plop false 42 hello world}
{b 1 false {bar} 4.2 plop false 42 hello world}
{b 2 true {bar} 4.2 plop false 42 hello world}
{b 2 false {bar} 4.2 plop false 42 hello world}
{b 3 true {bar} 4.2 plop false 42 hello world}
{b 3 false {bar} 4.2 plop false 42 hello world}
{b 4 true {bar} 4.2 plop false 42 hello world}
{b 4 false {bar} 4.2 plop false 42 hello world}
```

## CrossJoinBy2

```go
func CrossJoinBy2[A, B, Out any](listA iter.Seq[A], listB iter.Seq[B], transform func(a A, b B) Out) iter.Seq[Out]
```

CrossJoinBy2 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/6QGp3W-bQU1](https://go.dev/play/p/6QGp3W-bQU1)

### Example: CrossJoinBy2

```go
{
	result := CrossJoinBy2(values("a", "b"), values(1, 2, 3, 4), func(a string, b int) string {
		return fmt.Sprintf("%v-%v", a, b)
	})
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
a-1
a-2
a-3
a-4
b-1
b-2
b-3
b-4
```

## CrossJoinBy3

```go
func CrossJoinBy3[A, B, C, Out any](listA iter.Seq[A], listB iter.Seq[B], listC iter.Seq[C], transform func(a A, b B, c C) Out) iter.Seq[Out]
```

CrossJoinBy3 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/8isgTsyfL-t](https://go.dev/play/p/8isgTsyfL-t)

### Example: CrossJoinBy3

```go
{
	result := CrossJoinBy3(values("a", "b"), values(1, 2, 3, 4), values(true, false), func(a string, b int, c bool) string {
		return fmt.Sprintf("%v-%v-%v", a, b, c)
	})
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
a-1-true
a-1-false
a-2-true
a-2-false
a-3-true
a-3-false
a-4-true
a-4-false
b-1-true
b-1-false
b-2-true
b-2-false
b-3-true
b-3-false
b-4-true
b-4-false
```

## CrossJoinBy4

```go
func CrossJoinBy4[A, B, C, D, Out any](listA iter.Seq[A], listB iter.Seq[B], listC iter.Seq[C], listD iter.Seq[D], transform func(a A, b B, c C, d D) Out) iter.Seq[Out]
```

CrossJoinBy4 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/9jthUzgF-u](https://go.dev/play/p/9jthUzgF-u)

### Example: CrossJoinBy4

```go
{
	result := CrossJoinBy4(values("a", "b"), values(1, 2, 3, 4), values(true, false), values(foo{bar: "bar"}), func(a string, b int, c bool, d foo) string {
		return fmt.Sprintf("%v-%v-%v-%v", a, b, c, d)
	})
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
a-1-true-{bar}
a-1-false-{bar}
a-2-true-{bar}
a-2-false-{bar}
a-3-true-{bar}
a-3-false-{bar}
a-4-true-{bar}
a-4-false-{bar}
b-1-true-{bar}
b-1-false-{bar}
b-2-true-{bar}
b-2-false-{bar}
b-3-true-{bar}
b-3-false-{bar}
b-4-true-{bar}
b-4-false-{bar}
```

## CrossJoinBy5

```go
func CrossJoinBy5[A, B, C, D, E, Out any](listA iter.Seq[A], listB iter.Seq[B], listC iter.Seq[C], listD iter.Seq[D], listE iter.Seq[E], transform func(a A, b B, c C, d D, e E) Out) iter.Seq[Out]
```

CrossJoinBy5 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/0XrQKOk-vw](https://go.dev/play/p/0XrQKOk-vw)

### Example: CrossJoinBy5

```go
{
	result := CrossJoinBy5(values("a", "b"), values(1, 2, 3, 4), values(true, false), values(foo{bar: "bar"}), values(4.2), func(a string, b int, c bool, d foo, e float64) string {
		return fmt.Sprintf("%v-%v-%v-%v-%v", a, b, c, d, e)
	})
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
a-1-true-{bar}-4.2
a-1-false-{bar}-4.2
a-2-true-{bar}-4.2
a-2-false-{bar}-4.2
a-3-true-{bar}-4.2
a-3-false-{bar}-4.2
a-4-true-{bar}-4.2
a-4-false-{bar}-4.2
b-1-true-{bar}-4.2
b-1-false-{bar}-4.2
b-2-true-{bar}-4.2
b-2-false-{bar}-4.2
b-3-true-{bar}-4.2
b-3-false-{bar}-4.2
b-4-true-{bar}-4.2
b-4-false-{bar}-4.2
```

## CrossJoinBy6

```go
func CrossJoinBy6[A, B, C, D, E, F, Out any](listA iter.Seq[A], listB iter.Seq[B], listC iter.Seq[C], listD iter.Seq[D], listE iter.Seq[E], listF iter.Seq[F], transform func(a A, b B, c C, d D, e E, f F) Out) iter.Seq[Out]
```

CrossJoinBy6 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/1SmFJ5-zr](https://go.dev/play/p/1SmFJ5-zr)

### Example: CrossJoinBy6

```go
{
	result := CrossJoinBy6(values("a", "b"), values(1, 2, 3, 4), values(true, false), values(foo{bar: "bar"}), values(4.2), values("plop"), func(a string, b int, c bool, d foo, e float64, f string) string {
		return fmt.Sprintf("%v-%v-%v-%v-%v-%v", a, b, c, d, e, f)
	})
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
a-1-true-{bar}-4.2-plop
a-1-false-{bar}-4.2-plop
a-2-true-{bar}-4.2-plop
a-2-false-{bar}-4.2-plop
a-3-true-{bar}-4.2-plop
a-3-false-{bar}-4.2-plop
a-4-true-{bar}-4.2-plop
a-4-false-{bar}-4.2-plop
b-1-true-{bar}-4.2-plop
b-1-false-{bar}-4.2-plop
b-2-true-{bar}-4.2-plop
b-2-false-{bar}-4.2-plop
b-3-true-{bar}-4.2-plop
b-3-false-{bar}-4.2-plop
b-4-true-{bar}-4.2-plop
b-4-false-{bar}-4.2-plop
```

## CrossJoinBy7

```go
func CrossJoinBy7[A, B, C, D, E, F, G, Out any](listA iter.Seq[A], listB iter.Seq[B], listC iter.Seq[C], listD iter.Seq[D], listE iter.Seq[E], listF iter.Seq[F], listG iter.Seq[G], transform func(a A, b B, c C, d D, e E, f F, g G) Out) iter.Seq[Out]
```

CrossJoinBy7 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/2TnGK6-zs](https://go.dev/play/p/2TnGK6-zs)

### Example: CrossJoinBy7

```go
{
	result := CrossJoinBy7(values("a", "b"), values(1, 2, 3, 4), values(true, false), values(foo{bar: "bar"}), values(4.2), values("plop"), values(false), func(a string, b int, c bool, d foo, e float64, f string, g bool) string {
		return fmt.Sprintf("%v-%v-%v-%v-%v-%v-%v", a, b, c, d, e, f, g)
	})
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
a-1-true-{bar}-4.2-plop-false
a-1-false-{bar}-4.2-plop-false
a-2-true-{bar}-4.2-plop-false
a-2-false-{bar}-4.2-plop-false
a-3-true-{bar}-4.2-plop-false
a-3-false-{bar}-4.2-plop-false
a-4-true-{bar}-4.2-plop-false
a-4-false-{bar}-4.2-plop-false
b-1-true-{bar}-4.2-plop-false
b-1-false-{bar}-4.2-plop-false
b-2-true-{bar}-4.2-plop-false
b-2-false-{bar}-4.2-plop-false
b-3-true-{bar}-4.2-plop-false
b-3-false-{bar}-4.2-plop-false
b-4-true-{bar}-4.2-plop-false
b-4-false-{bar}-4.2-plop-false
```

## CrossJoinBy8

```go
func CrossJoinBy8[A, B, C, D, E, F, G, H, Out any](listA iter.Seq[A], listB iter.Seq[B], listC iter.Seq[C], listD iter.Seq[D], listE iter.Seq[E], listF iter.Seq[F], listG iter.Seq[G], listH iter.Seq[H], transform func(a A, b B, c C, d D, e E, f F, g G, h H) Out) iter.Seq[Out]
```

CrossJoinBy8 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/3UoHL7-zt](https://go.dev/play/p/3UoHL7-zt)

### Example: CrossJoinBy8

```go
{
	result := CrossJoinBy8(values("a", "b"), values(1, 2, 3, 4), values(true, false), values(foo{bar: "bar"}), values(4.2), values("plop"), values(false), values(42), func(a string, b int, c bool, d foo, e float64, f string, g bool, h int) string {
		return fmt.Sprintf("%v-%v-%v-%v-%v-%v-%v-%v", a, b, c, d, e, f, g, h)
	})
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
a-1-true-{bar}-4.2-plop-false-42
a-1-false-{bar}-4.2-plop-false-42
a-2-true-{bar}-4.2-plop-false-42
a-2-false-{bar}-4.2-plop-false-42
a-3-true-{bar}-4.2-plop-false-42
a-3-false-{bar}-4.2-plop-false-42
a-4-true-{bar}-4.2-plop-false-42
a-4-false-{bar}-4.2-plop-false-42
b-1-true-{bar}-4.2-plop-false-42
b-1-false-{bar}-4.2-plop-false-42
b-2-true-{bar}-4.2-plop-false-42
b-2-false-{bar}-4.2-plop-false-42
b-3-true-{bar}-4.2-plop-false-42
b-3-false-{bar}-4.2-plop-false-42
b-4-true-{bar}-4.2-plop-false-42
b-4-false-{bar}-4.2-plop-false-42
```

## CrossJoinBy9

```go
func CrossJoinBy9[A, B, C, D, E, F, G, H, I, Out any](listA iter.Seq[A], listB iter.Seq[B], listC iter.Seq[C], listD iter.Seq[D], listE iter.Seq[E], listF iter.Seq[F], listG iter.Seq[G], listH iter.Seq[H], listI iter.Seq[I], transform func(a A, b B, c C, d D, e E, f F, g G, h H, i I) Out) iter.Seq[Out]
```

CrossJoinBy9 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/4VpIM8-zu](https://go.dev/play/p/4VpIM8-zu)

### Example: CrossJoinBy9

```go
{
	result := CrossJoinBy9(values("a", "b"), values(1, 2, 3, 4), values(true, false), values(foo{bar: "bar"}), values(4.2), values("plop"), values(false), values(42), values("hello world"), func(a string, b int, c bool, d foo, e float64, f string, g bool, h int, i string) string {
		return fmt.Sprintf("%v-%v-%v-%v-%v-%v-%v-%v-%v", a, b, c, d, e, f, g, h, i)
	})
	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
a-1-true-{bar}-4.2-plop-false-42-hello world
a-1-false-{bar}-4.2-plop-false-42-hello world
a-2-true-{bar}-4.2-plop-false-42-hello world
a-2-false-{bar}-4.2-plop-false-42-hello world
a-3-true-{bar}-4.2-plop-false-42-hello world
a-3-false-{bar}-4.2-plop-false-42-hello world
a-4-true-{bar}-4.2-plop-false-42-hello world
a-4-false-{bar}-4.2-plop-false-42-hello world
b-1-true-{bar}-4.2-plop-false-42-hello world
b-1-false-{bar}-4.2-plop-false-42-hello world
b-2-true-{bar}-4.2-plop-false-42-hello world
b-2-false-{bar}-4.2-plop-false-42-hello world
b-3-true-{bar}-4.2-plop-false-42-hello world
b-3-false-{bar}-4.2-plop-false-42-hello world
b-4-true-{bar}-4.2-plop-false-42-hello world
b-4-false-{bar}-4.2-plop-false-42-hello world
```

## CutPrefix

```go
func CutPrefix[T comparable, I ~func(func(T) bool)](collection I, separator []T) (after I, found bool)
```

CutPrefix returns collection without the provided leading prefix and reports whether it found the prefix. If collection doesn't start with prefix, CutPrefix returns collection, false. If prefix is empty, CutPrefix returns collection, true. Will iterate at most the size of separator before returning. Play: [https://go.dev/play/p/bPnV39zVnAV](https://go.dev/play/p/bPnV39zVnAV)

### Example: CutPrefix

```go
{
	collection := slices.Values([]string{"a", "b", "c", "d", "e", "f", "g"})

	after, found := CutPrefix(collection, []string{"a", "b", "c"})
	fmt.Printf("After: %v, Found: %t\n", slices.Collect(after), found)

	after2, found2 := CutPrefix(collection, []string{"b"})
	fmt.Printf("After: %v, Found: %t\n", slices.Collect(after2), found2)

	after3, found3 := CutPrefix(collection, []string{})
	fmt.Printf("After: %v, Found: %t\n", slices.Collect(after3), found3)

}
```

Output:

```text
After: [d e f g], Found: true
After: [a b c d e f g], Found: false
After: [a b c d e f g], Found: true
```

## CutSuffix

```go
func CutSuffix[T comparable, I ~func(func(T) bool)](collection I, separator []T) (before I, found bool)
```

CutSuffix returns collection without the provided ending suffix and reports whether it found the suffix. If collection doesn't end with suffix, CutSuffix returns collection, false. If suffix is empty, CutSuffix returns collection, true. Will iterate through the entire sequence and allocate a slice large enough to hold all elements. Long input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/CTRh9m1UHrZ](https://go.dev/play/p/CTRh9m1UHrZ)

### Example: CutSuffix

```go
{
	collection := slices.Values([]string{"a", "b", "c", "d", "e", "f", "g"})

	before, found := CutSuffix(collection, []string{"f", "g"})
	fmt.Printf("Before: %v, Found: %t\n", slices.Collect(before), found)

	before2, found2 := CutSuffix(collection, []string{"b"})
	fmt.Printf("Before: %v, Found: %t\n", slices.Collect(before2), found2)

	before3, found3 := CutSuffix(collection, []string{})
	fmt.Printf("Before: %v, Found: %t\n", slices.Collect(before3), found3)

}
```

Output:

```text
Before: [a b c d e], Found: true
Before: [a b c d e f g], Found: false
Before: [a b c d e f g], Found: true
```

## Drain

```go
func Drain[T any](collection iter.Seq[T])
```

Drain consumes an entire sequence.

### Example: Drain

```go
{
	list := slices.Values([]int64{1, 2, 3, 4})

	Drain(list)
}
```

## Drop

```go
func Drop[T any, I ~func(func(T) bool)](collection I, n int) I
```

Drop drops n elements from the beginning of a sequence. Play: [https://go.dev/play/p/O1J1-uWc3z9](https://go.dev/play/p/O1J1-uWc3z9)

### Example: Drop

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4, 5})

	result := Drop(list, 2)

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[2 3 4 5]
```

## DropByIndex

```go
func DropByIndex[T any, I ~func(func(T) bool)](collection I, indexes ...int) I
```

DropByIndex drops elements from a sequence by the index. Will allocate a map large enough to hold all distinct indexes. Play: [https://go.dev/play/p/vPbrZYgiU4q](https://go.dev/play/p/vPbrZYgiU4q)

### Example: DropByIndex

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4, 5})

	result := DropByIndex(list, 2)

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[0 1 3 4 5]
```

## DropLast

```go
func DropLast[T any, I ~func(func(T) bool)](collection I, n int) I
```

DropLast drops n elements from the end of a sequence. Will allocate a slice of length n. Play: [https://go.dev/play/p/-NzU5Px5Tp4](https://go.dev/play/p/-NzU5Px5Tp4)

## DropLastWhile

```go
func DropLastWhile[T any, I ~func(func(T) bool)](collection I, predicate func(item T) bool) I
```

DropLastWhile drops elements from the end of a sequence while the predicate returns true. Will allocate a slice large enough to hold the longest sequence of matching elements. Long input sequences of consecutive matches can cause excessive memory usage. Play: [https://go.dev/play/p/qZ81Cq7R-Yt](https://go.dev/play/p/qZ81Cq7R-Yt)

## DropWhile

```go
func DropWhile[T any, I ~func(func(T) bool)](collection I, predicate func(item T) bool) I
```

DropWhile drops elements from the beginning of a sequence while the predicate returns true. Play: [https://go.dev/play/p/zSM8x08a9QD](https://go.dev/play/p/zSM8x08a9QD)

### Example: DropWhile

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4, 5})

	result := DropWhile(list, func(val int) bool {
		return val < 2
	})

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[2 3 4 5]
```

## Earliest

```go
func Earliest(times iter.Seq[time.Time]) time.Time
```

Earliest search the minimum time.Time of a collection. Returns zero value when the collection is empty. Will iterate through the entire sequence. Play: [https://go.dev/play/p/fI6\_S10H7Py](https://go.dev/play/p/fI6_S10H7Py)

### Example: Earliest

```go
{
	now := time.Now()
	past := now.Add(-time.Hour)
	future := now.Add(time.Hour)

	result := Earliest(slices.Values([]time.Time{future, now, past}))

	fmt.Printf("%t", result.Equal(past))

}
```

Output:

```text
true
```

## EarliestBy

```go
func EarliestBy[T any](collection iter.Seq[T], transform func(item T) time.Time) T
```

EarliestBy search the minimum time.Time of a collection using the given transform function. Returns zero value when the collection is empty. Will iterate through the entire sequence. Play: [https://go.dev/play/p/y\_Pf3Jmw-B4](https://go.dev/play/p/y_Pf3Jmw-B4)

### Example: EarliestBy

```go
{
	type Event struct {
		Name string
		Time time.Time
	}

	now := time.Now()
	events := slices.Values([]Event{
		{Name: "Event A", Time: now.Add(time.Hour)},
		{Name: "Event B", Time: now},
		{Name: "Event C", Time: now.Add(-time.Hour)},
	})

	result := EarliestBy(events, func(event Event) time.Time {
		return event.Time
	})

	fmt.Printf("%s", result.Name)

}
```

Output:

```text
Event C
```

## ElementsMatch

```go
func ElementsMatch[T comparable](list1, list2 iter.Seq[T]) bool
```

ElementsMatch returns true if lists contain the same set of elements (including empty set). If there are duplicate elements, the number of occurrences in each list should match. The order of elements is not checked. Will iterate through each sequence before returning and allocate a map large enough to hold all distinct elements. Long heterogeneous input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/24SGQm1yMRe](https://go.dev/play/p/24SGQm1yMRe)

## ElementsMatchBy

```go
func ElementsMatchBy[T any, K comparable](list1, list2 iter.Seq[T], transform func(item T) K) bool
```

ElementsMatchBy returns true if lists contain the same set of elements' keys (including empty set). If there are duplicate keys, the number of occurrences in each list should match. The order of elements is not checked. Will iterate through each sequence before returning and allocate a map large enough to hold all distinct transformed elements. Long heterogeneous input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/I3vFrmQo43E](https://go.dev/play/p/I3vFrmQo43E)

## Empty

```go
func Empty[T any]() iter.Seq[T]
```

Empty returns an empty sequence. Play: [https://go.dev/play/p/Y9yplM3vGFe](https://go.dev/play/p/Y9yplM3vGFe)

## Entries

```go
func Entries[K comparable, V any](in ...map[K]V) iter.Seq2[K, V]
```

Entries transforms a map into a sequence of key/value pairs. Play: [https://go.dev/play/p/ckLxqTE9KCz](https://go.dev/play/p/ckLxqTE9KCz)

### Example: Entries

```go
{
	kv := map[string]int{"foo": 1, "bar": 2, "baz": 3}

	result := maps.Collect(Entries(kv))

	fmt.Printf("%v %v %v %v", len(result), result["foo"], result["bar"], result["baz"])

}
```

Output:

```text
3 1 2 3
```

## Every

```go
func Every[T comparable](collection iter.Seq[T], subset ...T) bool
```

Every returns true if all elements of a subset are contained in a collection or if the subset is empty. Will iterate through the entire sequence if subset elements always match. Play: [https://go.dev/play/p/rwM9Y353aIC](https://go.dev/play/p/rwM9Y353aIC)

## EveryBy

```go
func EveryBy[T any](collection iter.Seq[T], predicate func(item T) bool) bool
```

EveryBy returns true if the predicate returns true for all elements in the collection or if the collection is empty. Will iterate through the entire sequence if predicate never returns false.

## Fill

```go
func Fill[T lo.Clonable[T], I ~func(func(T) bool)](collection I, initial T) I
```

Fill replaces elements of a sequence with `initial` value. Play: [https://go.dev/play/p/mHShWq5ezMc](https://go.dev/play/p/mHShWq5ezMc)

### Example: Fill

```go
{
	list := slices.Values([]foo{{"a"}, {"a"}})

	result := Fill(list, foo{"b"})

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[{b} {b}]
```

## Filter

```go
func Filter[T any, I ~func(func(T) bool)](collection I, predicate func(item T) bool) I
```

Filter iterates over elements of collection, returning a sequence of all elements predicate returns true for. Play: [https://go.dev/play/p/psenko2KKsX](https://go.dev/play/p/psenko2KKsX)

### Example: Filter

```go
{
	list := slices.Values([]int64{1, 2, 3, 4})

	result := Filter(list, func(nbr int64) bool {
		return nbr%2 == 0
	})

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[2 4]
```

## FilterI

```go
func FilterI[T any, I ~func(func(T) bool)](collection I, predicate func(item T, index int) bool) I
```

FilterI iterates over elements of collection, returning a sequence of all elements predicate returns true for. Play: [https://go.dev/play/p/5fpdlQvdL-q](https://go.dev/play/p/5fpdlQvdL-q)

## FilterKeys

```go
func FilterKeys[K comparable, V any](in map[K]V, predicate func(key K, value V) bool) iter.Seq[K]
```

FilterKeys transforms a map into a sequence based on predicate returns true for specific elements. It is a mix of Filter and Keys. Play: [https://go.dev/play/p/ODxc6\_IiWtO](https://go.dev/play/p/ODxc6_IiWtO)

### Example: FilterKeys

```go
{
	kv := map[int]string{1: "foo", 2: "bar", 3: "baz"}

	result := slices.Collect(FilterKeys(kv, func(k int, v string) bool {
		return v == "foo"
	}))

	fmt.Printf("%v", result)

}
```

Output:

```text
[1]
```

## FilterMap

```go
func FilterMap[T, R any](collection iter.Seq[T], callback func(item T) (R, bool)) iter.Seq[R]
```

FilterMap returns a sequence obtained after both filtering and mapping using the given callback function. The callback function should return two values:

  - the result of the mapping operation and
  - whether the result element should be included or not.

Play: [https://go.dev/play/p/Gxwu8j\_TJuh](https://go.dev/play/p/Gxwu8j_TJuh)

### Example: FilterMap

```go
{
	list := slices.Values([]int64{1, 2, 3, 4})

	result := FilterMap(list, func(nbr int64) (string, bool) {
		return strconv.FormatInt(nbr*2, 10), nbr%2 == 0
	})

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[4 8]
```

## FilterMapI

```go
func FilterMapI[T, R any](collection iter.Seq[T], callback func(item T, index int) (R, bool)) iter.Seq[R]
```

FilterMapI returns a sequence obtained after both filtering and mapping using the given callback function. The callback function should return two values:

  - the result of the mapping operation and
  - whether the result element should be included or not.

Play: [https://go.dev/play/p/0XrQKOk-vw](https://go.dev/play/p/0XrQKOk-vw)

## FilterMapToSeq

```go
func FilterMapToSeq[K comparable, V, R any](in map[K]V, transform func(key K, value V) (R, bool)) iter.Seq[R]
```

FilterMapToSeq transforms a map into a sequence based on specified transform. The transform returns a value and a boolean. If the boolean is true, the value is added to the result sequence. If the boolean is false, the value is not added to the result sequence. The order of the keys in the input map is not specified and the order of the keys in the output sequence is not guaranteed. Play: [https://go.dev/play/p/HQgi01x8A4o](https://go.dev/play/p/HQgi01x8A4o)

### Example: FilterMapToSeq

```go
{
	kv := map[int]int64{1: 1, 2: 2, 3: 3, 4: 4}

	result := slices.Collect(FilterMapToSeq(kv, func(k int, v int64) (string, bool) {
		return fmt.Sprintf("%d_%d", k, v), k%2 == 0
	}))

	sort.Strings(result)
	fmt.Printf("%v", result)

}
```

Output:

```text
[2_2 4_4]
```

## FilterSeqToMap

```go
func FilterSeqToMap[T any, K comparable, V any](collection iter.Seq[T], transform func(item T) (K, V, bool)) map[K]V
```

FilterSeqToMap returns a map containing key-value pairs provided by transform function applied to elements of the given sequence. If any of two pairs have the same key the last one gets added to the map. The order of keys in returned map is not specified and is not guaranteed to be the same from the original sequence. The third return value of the transform function is a boolean that indicates whether the key-value pair should be included in the map. Will iterate through the entire sequence. Play: [https://go.dev/play/p/8PjCG2-zo](https://go.dev/play/p/8PjCG2-zo)

### Example: FilterSeqToMap

```go
{
	list := slices.Values([]string{"a", "aa", "aaa"})

	result := FilterSeqToMap(list, func(str string) (string, int, bool) {
		return str, len(str), len(str) > 1
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
map[aa:2 aaa:3]
```

## FilterSeqToMapI

```go
func FilterSeqToMapI[T any, K comparable, V any](collection iter.Seq[T], transform func(item T, index int) (K, V, bool)) map[K]V
```

FilterSeqToMapI returns a map containing key-value pairs provided by transform function applied to elements of the given sequence. If any of two pairs have the same key the last one gets added to the map. The order of keys in returned map is not specified and is not guaranteed to be the same from the original sequence. The third return value of the transform function is a boolean that indicates whether the key-value pair should be included in the map. Will iterate through the entire sequence. Play: [https://go.dev/play/p/9QkDH3-zp](https://go.dev/play/p/9QkDH3-zp)

## FilterValues

```go
func FilterValues[K comparable, V any](in map[K]V, predicate func(key K, value V) bool) iter.Seq[V]
```

FilterValues transforms a map into a sequence based on predicate returns true for specific elements. It is a mix of Filter and Values. Play: [https://go.dev/play/p/9SBiyOqgrl8](https://go.dev/play/p/9SBiyOqgrl8)

### Example: FilterValues

```go
{
	kv := map[int]string{1: "foo", 2: "bar", 3: "baz"}

	result := slices.Collect(FilterValues(kv, func(k int, v string) bool {
		return v == "foo"
	}))

	fmt.Printf("%v", result)

}
```

Output:

```text
[foo]
```

## Find

```go
func Find[T any](collection iter.Seq[T], predicate func(item T) bool) (T, bool)
```

Find searches for an element in a sequence based on a predicate. Returns element and true if element was found. Will iterate through the entire sequence if predicate never returns true. Play: [https://go.dev/play/p/4w28pF\_l58a](https://go.dev/play/p/4w28pF_l58a)

### Example: Find

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := slices.Values([]User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 35},
	})

	result, found := Find(users, func(user User) bool {
		return user.Age > 30
	})

	fmt.Printf("%s %t", result.Name, found)

}
```

Output:

```text
Charlie true
```

## FindDuplicates

```go
func FindDuplicates[T comparable, I ~func(func(T) bool)](collection I) I
```

FindDuplicates returns a sequence with the first occurrence of each duplicated element in the collection. The order of result values is determined by the order duplicates occur in the collection. Will allocate a map large enough to hold all distinct elements. Long heterogeneous input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/dw-VLQXKijT](https://go.dev/play/p/dw-VLQXKijT)

### Example: FindDuplicates

```go
{
	list := slices.Values([]int{1, 2, 2, 3, 3, 3, 4, 5})

	result := FindDuplicates(list)

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[2 3]
```

## FindDuplicatesBy

```go
func FindDuplicatesBy[T any, U comparable, I ~func(func(T) bool)](collection I, transform func(item T) U) I
```

FindDuplicatesBy returns a sequence with the first occurrence of each duplicated element in the collection. The order of result values is determined by the order duplicates occur in the sequence. A transform function is invoked for each element in the sequence to generate the criterion by which uniqueness is computed. Will allocate a map large enough to hold all distinct transformed elements. Long heterogeneous input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/tm1tZdC93OH](https://go.dev/play/p/tm1tZdC93OH)

### Example: FindDuplicatesBy

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := slices.Values([]User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 25},
		{Name: "David", Age: 30},
		{Name: "Eve", Age: 35},
	})

	result := FindDuplicatesBy(users, func(user User) int {
		return user.Age
	})

	fmt.Printf("%d", len(slices.Collect(result)))

}
```

Output:

```text
2
```

## FindIndexOf

```go
func FindIndexOf[T any](collection iter.Seq[T], predicate func(item T) bool) (T, int, bool)
```

FindIndexOf searches for an element in a sequence based on a predicate and returns the index and true. Returns -1 and false if the element is not found. Will iterate through the entire sequence if predicate never returns true. Play: [https://go.dev/play/p/ihchBAEkhXO](https://go.dev/play/p/ihchBAEkhXO)

### Example: FindIndexOf

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 5})

	result, index, found := FindIndexOf(list, func(n int) bool {
		return n > 2
	})

	fmt.Printf("%d %d %t", result, index, found)

}
```

Output:

```text
3 2 true
```

## FindLastIndexOf

```go
func FindLastIndexOf[T any](collection iter.Seq[T], predicate func(item T) bool) (T, int, bool)
```

FindLastIndexOf searches for the last element in a sequence based on a predicate and returns the index and true. Returns -1 and false if the element is not found. Will iterate through the entire sequence. Play: [https://go.dev/play/p/ezz6hXaC4Md](https://go.dev/play/p/ezz6hXaC4Md)

### Example: FindLastIndexOf

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 3, 5})

	result, index, found := FindLastIndexOf(list, func(n int) bool {
		return n == 3
	})

	fmt.Printf("%d %d %t", result, index, found)

}
```

Output:

```text
3 4 true
```

## FindOrElse

```go
func FindOrElse[T any](collection iter.Seq[T], fallback T, predicate func(item T) bool) T
```

FindOrElse searches for an element in a sequence based on a predicate. Returns the element if found or a given fallback value otherwise. Will iterate through the entire sequence if predicate never returns true. Play: [https://go.dev/play/p/1harvaiGMfI](https://go.dev/play/p/1harvaiGMfI)

### Example: FindOrElse

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 5})

	result := FindOrElse(list, -1, func(n int) bool {
		return n > 10
	})

	fmt.Printf("%d", result)

}
```

Output:

```text
-1
```

## FindUniques

```go
func FindUniques[T comparable, I ~func(func(T) bool)](collection I) I
```

FindUniques returns a sequence with all the elements that appear in the collection only once. The order of result values is determined by the order they occur in the collection. Will iterate through the entire sequence before yielding and allocate a map large enough to hold all distinct elements. Long heterogeneous input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/O8dwXEbT56F](https://go.dev/play/p/O8dwXEbT56F)

### Example: FindUniques

```go
{
	list := slices.Values([]int{1, 2, 2, 3, 3, 3, 4, 5})

	result := FindUniques(list)

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[1 4 5]
```

## FindUniquesBy

```go
func FindUniquesBy[T any, U comparable, I ~func(func(T) bool)](collection I, transform func(item T) U) I
```

FindUniquesBy returns a sequence with all the elements that appear in the collection only once. The order of result values is determined by the order they occur in the sequence. A transform function is invoked for each element in the sequence to generate the criterion by which uniqueness is computed. Will iterate through the entire sequence before yielding and allocate a map large enough to hold all distinct transformed elements. Long heterogeneous input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/TiwGIzeDuML](https://go.dev/play/p/TiwGIzeDuML)

### Example: FindUniquesBy

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := slices.Values([]User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 25},
		{Name: "David", Age: 30},
		{Name: "Eve", Age: 35},
	})

	result := FindUniquesBy(users, func(user User) int {
		return user.Age
	})

	fmt.Printf("%d", len(slices.Collect(result)))

}
```

Output:

```text
1
```

## First

```go
func First[T any](collection iter.Seq[T]) (T, bool)
```

First returns the first element of a collection and check for availability of the first element. Will iterate at most once. Play: [https://go.dev/play/p/EhNyrc8jPfY](https://go.dev/play/p/EhNyrc8jPfY)

### Example: First

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 5})

	result, found := First(list)

	fmt.Printf("%d %t", result, found)

}
```

Output:

```text
1 true
```

## FirstOr

```go
func FirstOr[T any](collection iter.Seq[T], fallback T) T
```

FirstOr returns the first element of a collection or the fallback value if empty. Will iterate at most once. Play: [https://go.dev/play/p/wGFXI5NHkE2](https://go.dev/play/p/wGFXI5NHkE2)

### Example: FirstOr

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 5})

	result := FirstOr(list, -1)

	fmt.Printf("%d", result)

}
```

Output:

```text
1
```

## FirstOrEmpty

```go
func FirstOrEmpty[T any](collection iter.Seq[T]) T
```

FirstOrEmpty returns the first element of a collection or zero value if empty. Will iterate at most once. Play: [https://go.dev/play/p/NTUTgPCfevx](https://go.dev/play/p/NTUTgPCfevx)

### Example: FirstOrEmpty

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 5})

	result := FirstOrEmpty(list)

	fmt.Printf("%d", result)

}
```

Output:

```text
1
```

## FlatMap

```go
func FlatMap[T, R any](collection iter.Seq[T], transform func(item T) iter.Seq[R]) iter.Seq[R]
```

FlatMap manipulates a sequence and transforms and flattens it to a sequence of another type. The transform function can either return a sequence or a `nil`, and in the `nil` case no value is yielded. Play: [https://go.dev/play/p/6toB9w2gpSy](https://go.dev/play/p/6toB9w2gpSy)

### Example: FlatMap

```go
{
	list := slices.Values([]int64{1, 2, 3, 4})

	result := FlatMap(list, func(nbr int64) iter.Seq[string] {
		return slices.Values([]string{
			strconv.FormatInt(nbr, 10),
			strconv.FormatInt(nbr, 2),
		})
	})

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[1 1 2 10 3 11 4 100]
```

## FlatMapI

```go
func FlatMapI[T, R any](collection iter.Seq[T], transform func(item T, index int) iter.Seq[R]) iter.Seq[R]
```

FlatMapI manipulates a sequence and transforms and flattens it to a sequence of another type. The transform function can either return a sequence or a `nil`, and in the `nil` case no value is yielded. Play: [https://go.dev/play/p/2ZtSMQm-xy](https://go.dev/play/p/2ZtSMQm-xy)

## Flatten

```go
func Flatten[T any, I ~func(func(T) bool)](collection []I) I
```

Flatten returns a sequence a single level deep. Play: [https://go.dev/play/p/CCklxuNk7Lm](https://go.dev/play/p/CCklxuNk7Lm)

### Example: Flatten

```go
{
	list := []iter.Seq[int]{slices.Values([]int{0, 1, 2}), slices.Values([]int{3, 4, 5})}

	result := Flatten(list)

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[0 1 2 3 4 5]
```

## ForEach

```go
func ForEach[T any](collection iter.Seq[T], callback func(item T))
```

ForEach iterates over elements of collection and invokes callback for each element. Will iterate through the entire sequence. Play: [https://go.dev/play/p/OvW9yNNYgsX](https://go.dev/play/p/OvW9yNNYgsX)

### Example: ForEach

```go
{
	list := slices.Values([]int64{1, 2, 3, 4})

	ForEach(list, func(x int64) {
		fmt.Println(x)
	})

}
```

Output:

```text
1
2
3
4
```

## ForEachI

```go
func ForEachI[T any](collection iter.Seq[T], callback func(item T, index int))
```

ForEachI iterates over elements of collection and invokes callback for each element. Will iterate through the entire sequence. Play: [https://go.dev/play/p/6NhAE0-zm](https://go.dev/play/p/6NhAE0-zm)

## ForEachWhile

```go
func ForEachWhile[T any](collection iter.Seq[T], predicate func(item T) bool)
```

ForEachWhile iterates over elements of collection and invokes predicate for each element collection return value decide to continue or break, like do while(). Will iterate through the entire sequence. Play: [https://go.dev/play/p/UsfPR\_gmSs7](https://go.dev/play/p/UsfPR_gmSs7)

### Example: ForEachWhile

```go
{
	list := slices.Values([]int64{1, 2, -math.MaxInt, 4})

	ForEachWhile(list, func(x int64) bool {
		if x < 0 {
			return false
		}
		fmt.Println(x)
		return true
	})

}
```

Output:

```text
1
2
```

## ForEachWhileI

```go
func ForEachWhileI[T any](collection iter.Seq[T], predicate func(item T, index int) bool)
```

ForEachWhileI iterates over elements of collection and invokes predicate for each element collection return value decide to continue or break, like do while(). Will iterate through the entire sequence. Play: [https://go.dev/play/p/8PjCG2-zo](https://go.dev/play/p/8PjCG2-zo)

## FromAnySeq

```go
func FromAnySeq[T any](collection iter.Seq[any]) iter.Seq[T]
```

FromAnySeq returns a sequence with all elements mapped to a type. Panics on type conversion failure. Play: [https://go.dev/play/p/wnOma1j5Uzu](https://go.dev/play/p/wnOma1j5Uzu)

## FromEntries

```go
func FromEntries[K comparable, V any](entries ...iter.Seq2[K, V]) map[K]V
```

FromEntries transforms a sequence of key/value pairs into a map. Play: [https://go.dev/play/p/MgEF1J5-tuK](https://go.dev/play/p/MgEF1J5-tuK)

### Example: FromEntries

```go
{
	result := FromEntries(maps.All(map[string]int{
		"foo": 1,
		"bar": 2,
		"baz": 3,
	}))

	fmt.Printf("%v %v %v %v", len(result), result["foo"], result["bar"], result["baz"])

}
```

Output:

```text
3 1 2 3
```

## FromPairs

```go
func FromPairs[K comparable, V any](entries ...iter.Seq2[K, V]) map[K]V
```

FromPairs transforms a sequence of key/value pairs into a map. Alias of FromEntries(). Play: [https://go.dev/play/p/GqPl6isVR9W](https://go.dev/play/p/GqPl6isVR9W)

## FromSeqPtr

```go
func FromSeqPtr[T any](collection iter.Seq[*T]) iter.Seq[T]
```

FromSeqPtr returns a sequence with the pointer values. Returns a zero value in case of a nil pointer element. Play: [https://go.dev/play/p/\_eO6scpLcBF](https://go.dev/play/p/_eO6scpLcBF)

## FromSeqPtrOr

```go
func FromSeqPtrOr[T any](collection iter.Seq[*T], fallback T) iter.Seq[T]
```

FromSeqPtrOr returns a sequence with the pointer values or the fallback value. Play: [https://go.dev/play/p/LJ17S4pvOjo](https://go.dev/play/p/LJ17S4pvOjo)

## GroupBy

```go
func GroupBy[T any, U comparable](collection iter.Seq[T], transform func(item T) U) map[U][]T
```

GroupBy returns an object composed of keys generated from the results of running each element of collection through transform. Will iterate through the entire sequence. Play: [https://go.dev/play/p/oRIakS89OYy](https://go.dev/play/p/oRIakS89OYy)

### Example: GroupBy

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4, 5})

	result := GroupBy(list, func(i int) int {
		return i % 3
	})

	fmt.Printf("%v\n", result[0])
	fmt.Printf("%v\n", result[1])
	fmt.Printf("%v\n", result[2])

}
```

Output:

```text
[0 3]
[1 4]
[2 5]
```

## GroupByMap

```go
func GroupByMap[T any, K comparable, V any](collection iter.Seq[T], transform func(item T) (K, V)) map[K][]V
```

GroupByMap returns an object composed of keys generated from the results of running each element of collection through transform. Will iterate through the entire sequence. Play: [https://go.dev/play/p/3UoHL7-zt](https://go.dev/play/p/3UoHL7-zt)

### Example: GroupByMap

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4, 5})

	result := GroupByMap(list, func(i int) (int, int) {
		return i % 3, i * 2
	})

	fmt.Printf("%v\n", result[0])
	fmt.Printf("%v\n", result[1])
	fmt.Printf("%v\n", result[2])

}
```

Output:

```text
[0 6]
[2 8]
[4 10]
```

## HasPrefix

```go
func HasPrefix[T comparable](collection iter.Seq[T], prefix ...T) bool
```

HasPrefix returns true if the collection has the prefix. Will iterate at most the size of prefix. Play: [https://go.dev/play/p/Fyj6uq-G5IH](https://go.dev/play/p/Fyj6uq-G5IH)

## HasSuffix

```go
func HasSuffix[T comparable](collection iter.Seq[T], suffix ...T) bool
```

HasSuffix returns true if the collection has the suffix. Will iterate through the entire sequence and allocate a slice the size of suffix. Play: [https://go.dev/play/p/r6bF9Rmq5S0](https://go.dev/play/p/r6bF9Rmq5S0)

## IndexOf

```go
func IndexOf[T comparable](collection iter.Seq[T], element T) int
```

IndexOf returns the index at which the first occurrence of a value is found in a sequence or -1 if the value cannot be found. Will iterate through the entire sequence if element is not found. Play: [https://go.dev/play/p/1OZHU2yfb-m](https://go.dev/play/p/1OZHU2yfb-m)

### Example: IndexOf

```go
{
	list := slices.Values([]string{"foo", "bar", "baz"})

	result := IndexOf(list, "bar")

	fmt.Printf("%d", result)

}
```

Output:

```text
1
```

## Interleave

```go
func Interleave[T any](collections ...iter.Seq[T]) iter.Seq[T]
```

Interleave round-robin alternating input sequences and sequentially appending value at index into result. Will allocate a slice the size of collections. Play: [https://go.dev/play/p/kNvnz4ClLgH](https://go.dev/play/p/kNvnz4ClLgH)

### Example: Interleave

```go
{
	list1 := []iter.Seq[int]{slices.Values([]int{1, 4, 7}), slices.Values([]int{2, 5, 8}), slices.Values([]int{3, 6, 9})}
	list2 := []iter.Seq[int]{slices.Values([]int{1}), slices.Values([]int{2, 5, 8}), slices.Values([]int{3, 6}), slices.Values([]int{4, 7, 9, 10})}

	result1 := slices.Collect(Interleave(list1...))
	result2 := slices.Collect(Interleave(list2...))

	fmt.Printf("%v\n", result1)
	fmt.Printf("%v\n", result2)

}
```

Output:

```text
[1 2 3 4 5 6 7 8 9]
[1 2 3 4 5 6 7 8 9 10]
```

## Intersect

```go
func Intersect[T comparable, I ~func(func(T) bool)](lists ...I) I
```

Intersect returns the intersection between given collections. Will allocate a map large enough to hold all distinct elements. Long heterogeneous input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/kz3cGhGZZWF](https://go.dev/play/p/kz3cGhGZZWF)

## IntersectBy

```go
func IntersectBy[T any, K comparable, I ~func(func(T) bool)](transform func(T) K, lists ...I) I
```

IntersectBy returns the intersection between given collections using a custom key selector function. Will allocate a map large enough to hold all distinct elements. Long heterogeneous input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/X2nEvHC-lE2](https://go.dev/play/p/X2nEvHC-lE2)

## Invert

```go
func Invert[K, V comparable](in iter.Seq2[K, V]) iter.Seq2[V, K]
```

Invert creates a sequence composed of inverted keys and values. Play: [https://go.dev/play/p/Iph19Lgcsx-](https://go.dev/play/p/Iph19Lgcsx-)

### Example: Invert

```go
{
	kv := maps.All(map[string]int{"foo": 1, "bar": 2, "baz": 3})

	result := maps.Collect(Invert(kv))

	fmt.Printf("%v %v %v %v", len(result), result[1], result[2], result[3])

}
```

Output:

```text
3 foo bar baz
```

## IsEmpty

```go
func IsEmpty[T any](collection iter.Seq[T]) bool
```

IsEmpty returns true if the sequence is empty. Will iterate at most once. Play: [https://go.dev/play/p/krZ-laaVi2C](https://go.dev/play/p/krZ-laaVi2C)

## IsNotEmpty

```go
func IsNotEmpty[T any](collection iter.Seq[T]) bool
```

IsNotEmpty returns true if the sequence is not empty. Will iterate at most once. Play: [https://go.dev/play/p/jMAjbDvrdPu](https://go.dev/play/p/jMAjbDvrdPu)

## IsSorted

```go
func IsSorted[T constraints.Ordered](collection iter.Seq[T]) bool
```

IsSorted checks if a sequence is sorted. Will iterate through the entire sequence. Play: [https://go.dev/play/p/o-BD4UOn-0U](https://go.dev/play/p/o-BD4UOn-0U)

### Example: IsSorted

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4, 5, 6, 7, 8, 9})

	result := IsSorted(list)

	fmt.Printf("%v", result)

}
```

Output:

```text
true
```

## IsSortedBy

```go
func IsSortedBy[T any, K constraints.Ordered](collection iter.Seq[T], transform func(item T) K) bool
```

IsSortedBy checks if a sequence is sorted by transform. Will iterate through the entire sequence. Play: [https://go.dev/play/p/AfYOiGWa78T](https://go.dev/play/p/AfYOiGWa78T)

### Example: IsSortedBy

```go
{
	list := slices.Values([]string{"a", "bb", "ccc"})

	result := IsSortedBy(list, func(s string) int {
		return len(s)
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
true
```

## KeyBy

```go
func KeyBy[K comparable, V any](collection iter.Seq[V], transform func(item V) K) map[K]V
```

KeyBy transforms a sequence to a map based on a pivot transform function. Will iterate through the entire sequence. Play: [https://go.dev/play/p/MMaHpzTqY0a](https://go.dev/play/p/MMaHpzTqY0a)

### Example: KeyBy

```go
{
	list := slices.Values([]string{"a", "aa", "aaa"})

	result := KeyBy(list, func(str string) int {
		return len(str)
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
map[1:a 2:aa 3:aaa]
```

## Keyify

```go
func Keyify[T comparable](collection iter.Seq[T]) map[T]struct{}
```

Keyify returns a map with each unique element of the sequence as a key. Will iterate through the entire sequence. Play: [https://go.dev/play/p/aHOD29\_l-rF](https://go.dev/play/p/aHOD29_l-rF)

### Example: Keyify

```go
{
	list := slices.Values([]string{"a", "a", "b", "b", "d"})

	set := Keyify(list)
	_, ok1 := set["a"]
	_, ok2 := set["c"]
	fmt.Printf("%v\n", ok1)
	fmt.Printf("%v\n", ok2)
	fmt.Printf("%v\n", set)

}
```

Output:

```text
true
false
map[a:{} b:{} d:{}]
```

## Keys

```go
func Keys[K comparable, V any](in ...map[K]V) iter.Seq[K]
```

Keys creates a sequence of the map keys. Play: [https://go.dev/play/p/Fu7h-eW18QM](https://go.dev/play/p/Fu7h-eW18QM)

### Example: Keys

```go
{
	kv := map[string]int{"foo": 1, "bar": 2}
	kv2 := map[string]int{"baz": 3}

	result := slices.Collect(Keys(kv, kv2))
	sort.Strings(result)
	fmt.Printf("%v", result)

}
```

Output:

```text
[bar baz foo]
```

## Last

```go
func Last[T any](collection iter.Seq[T]) (T, bool)
```

Last returns the last element of a collection or error if empty. Will iterate through the entire sequence. Play: [https://go.dev/play/p/eGZV-sSmn\_Q](https://go.dev/play/p/eGZV-sSmn_Q)

### Example: Last

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 5})

	result, found := Last(list)

	fmt.Printf("%d %t", result, found)

}
```

Output:

```text
5 true
```

## LastIndexOf

```go
func LastIndexOf[T comparable](collection iter.Seq[T], element T) int
```

LastIndexOf returns the index at which the last occurrence of a value is found in a sequence or -1 if the value cannot be found. Will iterate through the entire sequence. Play: [https://go.dev/play/p/QPATR3VC5wT](https://go.dev/play/p/QPATR3VC5wT)

### Example: LastIndexOf

```go
{
	list := slices.Values([]string{"foo", "bar", "baz", "bar"})

	result := LastIndexOf(list, "bar")

	fmt.Printf("%d", result)

}
```

Output:

```text
3
```

## LastOr

```go
func LastOr[T any](collection iter.Seq[T], fallback T) T
```

LastOr returns the last element of a collection or the fallback value if empty. Will iterate through the entire sequence. Play: [https://go.dev/play/p/HNubjW2Mrxs](https://go.dev/play/p/HNubjW2Mrxs)

### Example: LastOr

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 5})

	result := LastOr(list, -1)

	fmt.Printf("%d", result)

}
```

Output:

```text
5
```

## LastOrEmpty

```go
func LastOrEmpty[T any](collection iter.Seq[T]) T
```

LastOrEmpty returns the last element of a collection or zero value if empty. Will iterate through the entire sequence. Play: [https://go.dev/play/p/teODFK4YqM4](https://go.dev/play/p/teODFK4YqM4)

### Example: LastOrEmpty

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 5})

	result := LastOrEmpty(list)

	fmt.Printf("%d", result)

}
```

Output:

```text
5
```

## Latest

```go
func Latest(times iter.Seq[time.Time]) time.Time
```

Latest search the maximum time.Time of a collection. Returns zero value when the collection is empty. Will iterate through the entire sequence. Play: [https://go.dev/play/p/r5Yq6ATSHoH](https://go.dev/play/p/r5Yq6ATSHoH)

### Example: Latest

```go
{
	now := time.Now()
	past := now.Add(-time.Hour)
	future := now.Add(time.Hour)

	result := Latest(slices.Values([]time.Time{future, now, past}))

	fmt.Printf("%t", result.Equal(future))

}
```

Output:

```text
true
```

## LatestBy

```go
func LatestBy[T any](collection iter.Seq[T], transform func(item T) time.Time) T
```

LatestBy search the maximum time.Time of a collection using the given transform function. Returns zero value when the collection is empty. Will iterate through the entire sequence. Play: [https://go.dev/play/p/o\_daRzHrDUU](https://go.dev/play/p/o_daRzHrDUU)

### Example: LatestBy

```go
{
	type Event struct {
		Name string
		Time time.Time
	}

	now := time.Now()
	events := slices.Values([]Event{
		{Name: "Event A", Time: now.Add(time.Hour)},
		{Name: "Event B", Time: now},
		{Name: "Event C", Time: now.Add(-time.Hour)},
	})

	result := LatestBy(events, func(event Event) time.Time {
		return event.Time
	})

	fmt.Printf("%s", result.Name)

}
```

Output:

```text
Event A
```

## Length

```go
func Length[T any](collection iter.Seq[T]) int
```

Length returns the length of collection. Will iterate through the entire sequence.

### Example: Length

```go
{
	list := slices.Values([]int64{1, 2, 3, 4})

	result := Length(list)

	fmt.Printf("%v", result)

}
```

Output:

```text
4
```

## Map

```go
func Map[T, R any](collection iter.Seq[T], transform func(item T) R) iter.Seq[R]
```

Map manipulates a sequence and transforms it to a sequence of another type. Play: [https://go.dev/play/p/F\_FkOP-9F9T](https://go.dev/play/p/F_FkOP-9F9T)

### Example: Map

```go
{
	list := slices.Values([]int64{1, 2, 3, 4})

	result := Map(list, func(nbr int64) string {
		return strconv.FormatInt(nbr*2, 10)
	})

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[2 4 6 8]
```

## MapI

```go
func MapI[T, R any](collection iter.Seq[T], transform func(item T, index int) R) iter.Seq[R]
```

MapI manipulates a sequence and transforms it to a sequence of another type. Play: [https://go.dev/play/p/6gqemRweL-r](https://go.dev/play/p/6gqemRweL-r)

## MapToSeq

```go
func MapToSeq[K comparable, V, R any](in map[K]V, transform func(key K, value V) R) iter.Seq[R]
```

MapToSeq transforms a map into a sequence based on specified transform. Play: [https://go.dev/play/p/SEV4Vz5XFac](https://go.dev/play/p/SEV4Vz5XFac)

### Example: MapToSeq

```go
{
	kv := map[int]int64{1: 1, 2: 2, 3: 3, 4: 4}

	result := slices.Collect(MapToSeq(kv, func(k int, v int64) string {
		return fmt.Sprintf("%d_%d", k, v)
	}))

	sort.Strings(result)
	fmt.Printf("%v", result)

}
```

Output:

```text
[1_1 2_2 3_3 4_4]
```

## Max

```go
func Max[T constraints.Ordered](collection iter.Seq[T]) T
```

Max searches the maximum value of a collection. Returns zero value when the collection is empty. Will iterate through the entire sequence. Play: [https://go.dev/play/p/C2ZtW2bsBZ6](https://go.dev/play/p/C2ZtW2bsBZ6)

### Example: Max

```go
{
	list := slices.Values([]int{3, 1, 4, 1, 5, 9, 2, 6})

	result := Max(list)

	fmt.Printf("%d", result)

}
```

Output:

```text
9
```

## MaxBy

```go
func MaxBy[T any](collection iter.Seq[T], comparison func(a, b T) bool) T
```

MaxBy search the maximum value of a collection using the given comparison function. If several values of the collection are equal to the greatest value, returns the first such value. Returns zero value when the collection is empty. Will iterate through the entire sequence. Play: [https://go.dev/play/p/yBhXFJb5oxC](https://go.dev/play/p/yBhXFJb5oxC)

### Example: MaxBy

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := slices.Values([]User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 35},
	})

	result := MaxBy(users, func(a, b User) bool {
		return a.Age > b.Age
	})

	fmt.Printf("%s", result.Name)

}
```

Output:

```text
Charlie
```

## MaxIndex

```go
func MaxIndex[T constraints.Ordered](collection iter.Seq[T]) (T, int)
```

MaxIndex searches the maximum value of a collection and the index of the maximum value. Returns (zero value, -1) when the collection is empty. Will iterate through the entire sequence. Play: [https://go.dev/play/p/zeu2wUvhl5e](https://go.dev/play/p/zeu2wUvhl5e)

### Example: MaxIndex

```go
{
	list := slices.Values([]int{3, 1, 4, 1, 5, 9, 2, 6})

	result, index := MaxIndex(list)

	fmt.Printf("%d %d", result, index)

}
```

Output:

```text
9 5
```

## MaxIndexBy

```go
func MaxIndexBy[T any](collection iter.Seq[T], comparison func(a, b T) bool) (T, int)
```

MaxIndexBy search the maximum value of a collection using the given comparison function and the index of the maximum value. If several values of the collection are equal to the greatest value, returns the first such value. Returns (zero value, -1) when the collection is empty. Will iterate through the entire sequence. Play: [https://go.dev/play/p/MXyE6BTILjx](https://go.dev/play/p/MXyE6BTILjx)

### Example: MaxIndexBy

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := slices.Values([]User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 35},
	})

	result, index := MaxIndexBy(users, func(a, b User) bool {
		return a.Age > b.Age
	})

	fmt.Printf("%s %d", result.Name, index)

}
```

Output:

```text
Charlie 2
```

## Mean

```go
func Mean[T constraints.Float | constraints.Integer](collection iter.Seq[T]) T
```

Mean calculates the mean of a collection of numbers. Will iterate through the entire sequence. Play: [https://go.dev/play/p/Lez0CsvVRl\_l](https://go.dev/play/p/Lez0CsvVRl_l)

### Example: Mean

```go
{
	ints := slices.Values([]int{1, 2, 3, 4, 5})

	result := Mean(ints)

	fmt.Printf("%v", result)

}
```

Output:

```text
3
```

## MeanBy

```go
func MeanBy[T any, R constraints.Float | constraints.Integer](collection iter.Seq[T], transform func(item T) R) R
```

MeanBy calculates the mean of a collection of numbers using the given return value from the iteration function. Will iterate through the entire sequence. Play: [https://go.dev/play/p/Ked4rpztH5Y](https://go.dev/play/p/Ked4rpztH5Y)

### Example: MeanBy

```go
{
	strs := slices.Values([]string{"foo", "bar"})

	result := MeanBy(strs, func(item string) int {
		return len(item)
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
3
```

## Min

```go
func Min[T constraints.Ordered](collection iter.Seq[T]) T
```

Min search the minimum value of a collection. Returns zero value when the collection is empty. Will iterate through the entire sequence. Play: [https://go.dev/play/p/0VihyYEaM-M](https://go.dev/play/p/0VihyYEaM-M)

### Example: Min

```go
{
	list := slices.Values([]int{3, 1, 4, 1, 5, 9, 2, 6})

	result := Min(list)

	fmt.Printf("%d", result)

}
```

Output:

```text
1
```

## MinBy

```go
func MinBy[T any](collection iter.Seq[T], comparison func(a, b T) bool) T
```

MinBy search the minimum value of a collection using the given comparison function. If several values of the collection are equal to the smallest value, returns the first such value. Returns zero value when the collection is empty. Will iterate through the entire sequence. Play: [https://go.dev/play/p/J5koo8khN-g](https://go.dev/play/p/J5koo8khN-g)

### Example: MinBy

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := slices.Values([]User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 35},
	})

	result := MinBy(users, func(a, b User) bool {
		return a.Age < b.Age
	})

	fmt.Printf("%s", result.Name)

}
```

Output:

```text
Alice
```

## MinIndex

```go
func MinIndex[T constraints.Ordered](collection iter.Seq[T]) (T, int)
```

MinIndex search the minimum value of a collection and the index of the minimum value. Returns (zero value, -1) when the collection is empty. Will iterate through the entire sequence. Play: [https://go.dev/play/p/70ncPxECj6l](https://go.dev/play/p/70ncPxECj6l)

### Example: MinIndex

```go
{
	list := slices.Values([]int{3, 1, 4, 1, 5, 9, 2, 6})

	result, index := MinIndex(list)

	fmt.Printf("%d %d", result, index)

}
```

Output:

```text
1 1
```

## MinIndexBy

```go
func MinIndexBy[T any](collection iter.Seq[T], comparison func(a, b T) bool) (T, int)
```

MinIndexBy search the minimum value of a collection using the given comparison function and the index of the minimum value. If several values of the collection are equal to the smallest value, returns the first such value. Returns (zero value, -1) when the collection is empty. Will iterate through the entire sequence. Play: [https://go.dev/play/p/blldzWJpqVa](https://go.dev/play/p/blldzWJpqVa)

### Example: MinIndexBy

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := slices.Values([]User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 35},
	})

	result, index := MinIndexBy(users, func(a, b User) bool {
		return a.Age < b.Age
	})

	fmt.Printf("%s %d", result.Name, index)

}
```

Output:

```text
Alice 0
```

## Mode

```go
func Mode[T constraints.Integer | constraints.Float](collection iter.Seq[T]) []T
```

Mode returns the mode (most frequent value) of a collection. If multiple values have the same highest frequency, then multiple values are returned. If the collection is empty, then the zero value of T is returned. Will iterate through the entire sequence and allocate a map large enough to hold all distinct elements. Long heterogeneous input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/c\_cmMMA5EhH](https://go.dev/play/p/c_cmMMA5EhH)

## None

```go
func None[T comparable](collection iter.Seq[T], subset ...T) bool
```

None returns true if no element of a subset is contained in a collection or if the subset is empty. Will iterate through the entire sequence if subset elements never match. Play: [https://go.dev/play/p/L7mm5S4a8Yo](https://go.dev/play/p/L7mm5S4a8Yo)

## NoneBy

```go
func NoneBy[T any](collection iter.Seq[T], predicate func(item T) bool) bool
```

NoneBy returns true if the predicate returns true for none of the elements in the collection or if the collection is empty. Will iterate through the entire sequence if predicate never returns true.

## Nth

```go
func Nth[T any, N constraints.Integer](collection iter.Seq[T], nth N) (T, error)
```

Nth returns the element at index `nth` of collection. An error is returned when nth is out of bounds. Will iterate n times through the sequence. Play: [https://go.dev/play/p/FqgCobsKqva](https://go.dev/play/p/FqgCobsKqva)

### Example: Nth

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 5})

	result, err := Nth(list, 2)

	fmt.Printf("%d %v", result, err)

}
```

Output:

```text
3 <nil>
```

## NthOr

```go
func NthOr[T any, N constraints.Integer](collection iter.Seq[T], nth N, fallback T) T
```

NthOr returns the element at index `nth` of collection. If `nth` is out of bounds, it returns the fallback value instead of an error. Will iterate n times through the sequence. Play: [https://go.dev/play/p/MNweuhpy4Ym](https://go.dev/play/p/MNweuhpy4Ym)

### Example: NthOr

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 5})

	result := NthOr(list, 2, -1)

	fmt.Printf("%d", result)

}
```

Output:

```text
3
```

## NthOrEmpty

```go
func NthOrEmpty[T any, N constraints.Integer](collection iter.Seq[T], nth N) T
```

NthOrEmpty returns the element at index `nth` of collection. If `nth` is out of bounds, it returns the zero value (empty value) for that type. Will iterate n times through the sequence. Play: [https://go.dev/play/p/pC0Zhu3EUhe](https://go.dev/play/p/pC0Zhu3EUhe)

### Example: NthOrEmpty

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 5})

	result := NthOrEmpty(list, 2)

	fmt.Printf("%d", result)

}
```

Output:

```text
3
```

## PartitionBy

```go
func PartitionBy[T any, K comparable](collection iter.Seq[T], transform func(item T) K) [][]T
```

PartitionBy returns a sequence of elements split into groups. The order of grouped values is determined by the order they occur in collection. The grouping is generated from the results of running each element of collection through transform. Will allocate a map large enough to hold all distinct transformed elements. Long heterogeneous input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/VxTx8mva28z](https://go.dev/play/p/VxTx8mva28z)

### Example: PartitionBy

```go
{
	list := slices.Values([]int{-2, -1, 0, 1, 2, 3, 4})

	result := PartitionBy(list, func(x int) string {
		if x < 0 {
			return "negative"
		} else if x%2 == 0 {
			return "even"
		}
		return "odd"
	})

	for _, v := range result {
		fmt.Printf("%v\n", v)
	}

}
```

Output:

```text
[-2 -1]
[0 2 4]
[1 3]
```

## Product

```go
func Product[T constraints.Float | constraints.Integer | constraints.Complex](collection iter.Seq[T]) T
```

Product gets the product of the values in a collection. If collection is empty 1 is returned. Will iterate through the entire sequence. Play: [https://go.dev/play/p/AOMCD1Yl5Bc](https://go.dev/play/p/AOMCD1Yl5Bc)

### Example: Product

```go
{
	ints := slices.Values([]int{1, 2, 3, 4, 5})

	result := Product(ints)

	fmt.Printf("%v", result)

}
```

Output:

```text
120
```

## ProductBy

```go
func ProductBy[T any, R constraints.Float | constraints.Integer | constraints.Complex](collection iter.Seq[T], transform func(item T) R) R
```

ProductBy summarizes the values in a collection using the given return value from the iteration function. If collection is empty 1 is returned. Will iterate through the entire sequence. Play: [https://go.dev/play/p/dgFCRJrlPHY](https://go.dev/play/p/dgFCRJrlPHY)

### Example: ProductBy

```go
{
	strs := slices.Values([]string{"foo", "bar"})

	result := ProductBy(strs, func(item string) int {
		return len(item)
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
9
```

## Range

```go
func Range(elementNum int) iter.Seq[int]
```

Range creates a sequence of numbers (positive and/or negative) with given length. Play: [https://go.dev/play/p/79QUZBa8Ukn](https://go.dev/play/p/79QUZBa8Ukn)

### Example: Range

```go
{
	result1 := Range(4)
	result2 := Range(-4)
	result3 := RangeFrom(1, 5)
	result4 := RangeFrom(1.0, 5)
	result5 := RangeWithSteps(0, 20, 5)
	result6 := RangeWithSteps[float32](-1.0, -4.0, -1.0)
	result7 := RangeWithSteps(1, 4, -1)
	result8 := Range(0)

	fmt.Printf("%v\n", slices.Collect(result1))
	fmt.Printf("%v\n", slices.Collect(result2))
	fmt.Printf("%v\n", slices.Collect(result3))
	fmt.Printf("%v\n", slices.Collect(result4))
	fmt.Printf("%v\n", slices.Collect(result5))
	fmt.Printf("%v\n", slices.Collect(result6))
	fmt.Printf("%v\n", slices.Collect(result7))
	fmt.Printf("%v\n", slices.Collect(result8))

}
```

Output:

```text
[0 1 2 3]
[0 -1 -2 -3]
[1 2 3 4 5]
[1 2 3 4 5]
[0 5 10 15]
[-1 -2 -3]
[]
[]
```

## RangeFrom

```go
func RangeFrom[T constraints.Integer | constraints.Float](start T, elementNum int) iter.Seq[T]
```

RangeFrom creates a sequence of numbers from start with specified length. Play: [https://go.dev/play/p/WHP\_NI5scj9](https://go.dev/play/p/WHP_NI5scj9)

## RangeWithSteps

```go
func RangeWithSteps[T constraints.Integer | constraints.Float](start, end, step T) iter.Seq[T]
```

RangeWithSteps creates a sequence of numbers (positive and/or negative) progressing from start up to, but not including end. step set to zero will return an empty sequence. Play: [https://go.dev/play/p/qxm2YNLG0vT](https://go.dev/play/p/qxm2YNLG0vT)

## Reduce

```go
func Reduce[T, R any](collection iter.Seq[T], accumulator func(agg R, item T) R, initial R) R
```

Reduce reduces collection to a value which is the accumulated result of running each element in collection through accumulator, where each successive invocation is supplied the return value of the previous. Will iterate through the entire sequence. Play: [https://go.dev/play/p/l5wWLATXclf](https://go.dev/play/p/l5wWLATXclf)

### Example: Reduce

```go
{
	list := slices.Values([]int64{1, 2, 3, 4})

	result := Reduce(list, func(agg, item int64) int64 {
		return agg + item
	}, 0)

	fmt.Printf("%v", result)

}
```

Output:

```text
10
```

## ReduceI

```go
func ReduceI[T, R any](collection iter.Seq[T], accumulator func(agg R, item T, index int) R, initial R) R
```

ReduceI reduces collection to a value which is the accumulated result of running each element in collection through accumulator, where each successive invocation is supplied the return value of the previous. Will iterate through the entire sequence. Play: [https://go.dev/play/p/3AuTNRn-yz](https://go.dev/play/p/3AuTNRn-yz)

## ReduceLast

```go
func ReduceLast[T, R any](collection iter.Seq[T], accumulator func(agg R, item T) R, initial R) R
```

ReduceLast is like Reduce except that it iterates over elements of collection in reverse. Will iterate through the entire sequence and allocate a slice large enough to hold all elements. Long input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/D2ZGZ2pN270](https://go.dev/play/p/D2ZGZ2pN270)

### Example: ReduceLast

```go
{
	list := slices.Values([][]int{{0, 1}, {2, 3}, {4, 5}})

	result := ReduceLast(list, func(agg, item []int) []int {
		return append(agg, item...)
	}, []int{})

	fmt.Printf("%v", result)

}
```

Output:

```text
[4 5 2 3 0 1]
```

## ReduceLastI

```go
func ReduceLastI[T, R any](collection iter.Seq[T], accumulator func(agg R, item T, index int) R, initial R) R
```

ReduceLastI is like Reduce except that it iterates over elements of collection in reverse. Will iterate through the entire sequence and allocate a slice large enough to hold all elements. Long input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/5CwPTPz-zb](https://go.dev/play/p/5CwPTPz-zb)

## Reject

```go
func Reject[T any, I ~func(func(T) bool)](collection I, predicate func(item T) bool) I
```

Reject is the opposite of Filter, this method returns the elements of collection that predicate does not return true for. Play: [https://go.dev/play/p/IIQcknFhZnq](https://go.dev/play/p/IIQcknFhZnq)

### Example: Reject

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4, 5})

	result := Reject(list, func(x int) bool {
		return x%2 == 0
	})

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[1 3 5]
```

## RejectI

```go
func RejectI[T any, I ~func(func(T) bool)](collection I, predicate func(item T, index int) bool) I
```

RejectI is the opposite of Filter, this method returns the elements of collection that predicate does not return true for. Play: [https://go.dev/play/p/7YsLP1-zx](https://go.dev/play/p/7YsLP1-zx)

## RejectMap

```go
func RejectMap[T, R any](collection iter.Seq[T], callback func(item T) (R, bool)) iter.Seq[R]
```

RejectMap is the opposite of FilterMap, this method returns a sequence obtained after both filtering and mapping using the given callback function. The callback function should return two values:

  - the result of the mapping operation and
  - whether the result element should be included or not.

Play: [https://go.dev/play/p/51jRHVYscgi](https://go.dev/play/p/51jRHVYscgi)

## RejectMapI

```go
func RejectMapI[T, R any](collection iter.Seq[T], callback func(item T, index int) (R, bool)) iter.Seq[R]
```

RejectMapI is the opposite of FilterMap, this method returns a sequence obtained after both filtering and mapping using the given callback function. The callback function should return two values:

  - the result of the mapping operation and
  - whether the result element should be included or not.

Play: [https://go.dev/play/p/9jthUzgF-u](https://go.dev/play/p/9jthUzgF-u)

## Repeat

```go
func Repeat[T lo.Clonable[T]](count int, initial T) iter.Seq[T]
```

Repeat builds a sequence with N copies of initial value. Play: [https://go.dev/play/p/xs-aq0p\_uDP](https://go.dev/play/p/xs-aq0p_uDP)

### Example: Repeat

```go
{
	result := Repeat(2, foo{"a"})

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[{a} {a}]
```

## RepeatBy

```go
func RepeatBy[T any](count int, callback func(index int) T) iter.Seq[T]
```

RepeatBy builds a sequence with values returned by N calls of transform. Play: [https://go.dev/play/p/i7BuZQBcUzZ](https://go.dev/play/p/i7BuZQBcUzZ)

### Example: RepeatBy

```go
{
	result := RepeatBy(5, func(i int) string {
		return strconv.FormatInt(int64(math.Pow(float64(i), 2)), 10)
	})

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[0 1 4 9 16]
```

## Replace

```go
func Replace[T comparable, I ~func(func(T) bool)](collection I, old, nEw T, n int) I
```

Replace returns a sequence with the first n non-overlapping instances of old replaced by new. Play: [https://go.dev/play/p/aFXjeyf0KqV](https://go.dev/play/p/aFXjeyf0KqV)

### Example: Replace

```go
{
	list := slices.Values([]int{0, 1, 0, 1, 2, 3, 0})

	result := Replace(list, 0, 42, 1)
	fmt.Printf("%v\n", slices.Collect(result))

	result = Replace(list, -1, 42, 1)
	fmt.Printf("%v\n", slices.Collect(result))

	result = Replace(list, 0, 42, 2)
	fmt.Printf("%v\n", slices.Collect(result))

	result = Replace(list, 0, 42, -1)
	fmt.Printf("%v\n", slices.Collect(result))

}
```

Output:

```text
[42 1 0 1 2 3 0]
[0 1 0 1 2 3 0]
[42 1 42 1 2 3 0]
[42 1 42 1 2 3 42]
```

## ReplaceAll

```go
func ReplaceAll[T comparable, I ~func(func(T) bool)](collection I, old, nEw T) I
```

ReplaceAll returns a sequence with all non-overlapping instances of old replaced by new. Play: [https://go.dev/play/p/sOckhMvvwjc](https://go.dev/play/p/sOckhMvvwjc)

## Reverse

```go
func Reverse[T any, I ~func(func(T) bool)](collection I) I
```

Reverse reverses a sequence so that the first element becomes the last, the second element becomes the second to last, and so on. Will iterate through the entire sequence and allocate a slice large enough to hold all elements. Long input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/9jthUzgF-u](https://go.dev/play/p/9jthUzgF-u)

### Example: Reverse

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4, 5})

	result := slices.Collect(Reverse(list))

	fmt.Printf("%v", result)

}
```

Output:

```text
[5 4 3 2 1 0]
```

## Sample

```go
func Sample[T any](collection iter.Seq[T]) T
```

Sample returns a random item from collection. Will iterate through the entire sequence and allocate a slice large enough to hold all elements. Long input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/YDJVX0UXYDi](https://go.dev/play/p/YDJVX0UXYDi)

## SampleBy

```go
func SampleBy[T any](collection iter.Seq[T], randomIntGenerator func(int) int) T
```

SampleBy returns a random item from collection, using randomIntGenerator as the random index generator. Will iterate through the entire sequence and allocate a slice large enough to hold all elements. Long input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/QQooySxORib](https://go.dev/play/p/QQooySxORib)

## Samples

```go
func Samples[T any, I ~func(func(T) bool)](collection I, count int) I
```

Samples returns N random unique items from collection. Will iterate through the entire sequence and allocate a slice large enough to hold all elements. Long input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/GUTFx9LQ8pP](https://go.dev/play/p/GUTFx9LQ8pP)

## SamplesBy

```go
func SamplesBy[T any, I ~func(func(T) bool)](collection I, count int, randomIntGenerator func(int) int) I
```

SamplesBy returns N random unique items from collection, using randomIntGenerator as the random index generator. Will iterate through the entire sequence and allocate a slice large enough to hold all elements. Long input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/fX2FEtixrVG](https://go.dev/play/p/fX2FEtixrVG)

## Seq2KeyToSeq

```go
func Seq2KeyToSeq[K, V any](in iter.Seq2[K, V]) iter.Seq[K]
```

Seq2KeyToSeq converts a sequence of key-value pairs into a sequence of keys. Play: [https://go.dev/play/p/W6xM7zZ9oSt](https://go.dev/play/p/W6xM7zZ9oSt)

### Example: Seq2KeyToSeq

```go
{
	result := slices.Collect(Seq2KeyToSeq(maps.All(map[string]int{
		"foo": 1,
		"bar": 2,
		"baz": 3,
	})))

	sort.Strings(result)
	fmt.Printf("%v", result)

}
```

Output:

```text
[bar baz foo]
```

## Seq2ValueToSeq

```go
func Seq2ValueToSeq[K, V any](in iter.Seq2[K, V]) iter.Seq[V]
```

Seq2ValueToSeq converts a sequence of key-value pairs into a sequence of values. Play: [https://go.dev/play/p/X7yN8aA1pUv](https://go.dev/play/p/X7yN8aA1pUv)

### Example: Seq2ValueToSeq

```go
{
	result := slices.Collect(Seq2ValueToSeq(maps.All(map[string]int{
		"foo": 1,
		"bar": 2,
		"baz": 3,
	})))

	sort.Ints(result)
	fmt.Printf("%v", result)

}
```

Output:

```text
[1 2 3]
```

## SeqToChannel

```go
func SeqToChannel[T any](bufferSize int, collection iter.Seq[T]) <-chan T
```

SeqToChannel returns a read-only channel of collection elements. Play: [https://go.dev/play/p/id3jqJPffT6](https://go.dev/play/p/id3jqJPffT6)

## SeqToChannel2

```go
func SeqToChannel2[K, V any](bufferSize int, collection iter.Seq2[K, V]) <-chan lo.Tuple2[K, V]
```

SeqToChannel2 returns a read-only channel of collection elements. Play: [https://go.dev/play/p/rpJdVnXUaG-](https://go.dev/play/p/rpJdVnXUaG-)

## SeqToMap

```go
func SeqToMap[T any, K comparable, V any](collection iter.Seq[T], transform func(item T) (K, V)) map[K]V
```

SeqToMap returns a map containing key-value pairs provided by transform function applied to elements of the given sequence. If any of two pairs have the same key the last one gets added to the map. The order of keys in returned map is not specified and is not guaranteed to be the same from the original sequence. Alias of Associate(). Will iterate through the entire sequence. Play: [https://go.dev/play/p/6NhAE0-zm](https://go.dev/play/p/6NhAE0-zm)

### Example: SeqToMap

```go
{
	list := slices.Values([]string{"a", "aa", "aaa"})

	result := SeqToMap(list, func(str string) (string, int) {
		return str, len(str)
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
map[a:1 aa:2 aaa:3]
```

## SeqToMapI

```go
func SeqToMapI[T any, K comparable, V any](collection iter.Seq[T], transform func(item T, index int) (K, V)) map[K]V
```

SeqToMapI returns a map containing key-value pairs provided by transform function applied to elements of the given sequence. If any of two pairs have the same key the last one gets added to the map. The order of keys in returned map is not specified and is not guaranteed to be the same from the original sequence. Alias of AssociateI(). Will iterate through the entire sequence. Play: [https://go.dev/play/p/7OiBF1-zn](https://go.dev/play/p/7OiBF1-zn)

## SeqToSeq2

```go
func SeqToSeq2[T any](in iter.Seq[T]) iter.Seq2[int, T]
```

SeqToSeq2 converts a sequence into a sequence of key-value pairs, where the first element of iter.Seq2 is the index (starting from 0 and incrementing by 1 for each item). Play: [https://go.dev/play/p/V5wL9xY8nQr](https://go.dev/play/p/V5wL9xY8nQr)

### Example: SeqToSeq2

```go
{
	result := maps.Collect(SeqToSeq2(slices.Values([]string{"foo", "bar", "baz"})))

	fmt.Printf("%v %v %v %v", len(result), result[0], result[1], result[2])

}
```

Output:

```text
3 foo bar baz
```

## Shuffle

```go
func Shuffle[T any, I ~func(func(T) bool)](collection I) I
```

Shuffle returns a sequence of shuffled values. Uses the Fisher-Yates shuffle algorithm. Will iterate through the entire sequence and allocate a slice large enough to hold all elements. Long input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/8isgTsyfL-t](https://go.dev/play/p/8isgTsyfL-t)

### Example: Shuffle

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4, 5})

	result := slices.Collect(Shuffle(list))

	fmt.Printf("%v", result)
}
```

## Slice

```go
func Slice[T any, I ~func(func(T) bool)](collection I, start, end int) I
```

Slice returns a subset of a sequence from `start` up to, but not including `end`. Will iterate at most end times. Play: [https://go.dev/play/p/jKIu1oPf5hK](https://go.dev/play/p/jKIu1oPf5hK)

### Example: Slice

```go
{
	list := values(0, 1, 2, 3, 4, 5)

	result := Slice(list, 1, 4)
	fmt.Printf("%v\n", slices.Collect(result))

	result = Slice(list, 4, 1)
	fmt.Printf("%v\n", slices.Collect(result))

	result = Slice(list, 4, 5)
	fmt.Printf("%v\n", slices.Collect(result))

}
```

Output:

```text
[1 2 3]
[]
[4]
```

## Sliding

```go
func Sliding[T any](collection iter.Seq[T], size, step int) iter.Seq[[]T]
```

Sliding creates a sequence of sliding windows of a given size with a given step. offset = step - size: offset == 0 means adjacent windows (no overlap/gap); offset \< 0 means overlapping windows; offset > 0 means gaps between windows. Only full-size windows are yielded; a partial window at the end is not yielded. Play: [https://go.dev/play/p/mzhO4CZeiik](https://go.dev/play/p/mzhO4CZeiik)

### Example: Sliding

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 5, 6, 7, 8})

	result := Sliding(list, 2, 3)

	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
[1 2]
[4 5]
[7 8]
```

## Some

```go
func Some[T comparable](collection iter.Seq[T], subset ...T) bool
```

Some returns true if at least 1 element of a subset is contained in a collection. If the subset is empty Some returns false. Will iterate through the entire sequence if subset elements never match. Play: [https://go.dev/play/p/KmX-fXictQl](https://go.dev/play/p/KmX-fXictQl)

## SomeBy

```go
func SomeBy[T any](collection iter.Seq[T], predicate func(item T) bool) bool
```

SomeBy returns true if the predicate returns true for any of the elements in the collection. If the collection is empty SomeBy returns false. Will iterate through the entire sequence if predicate never returns true.

## Splice

```go
func Splice[T any, I ~func(func(T) bool)](collection I, index int, elements ...T) I
```

Splice inserts multiple elements at index i. The helper is protected against overflow errors. Play: [https://go.dev/play/p/TevQSvDKO\_i](https://go.dev/play/p/TevQSvDKO_i)

## Subset

```go
func Subset[T any, I ~func(func(T) bool)](collection I, offset, length int) I
```

Subset returns a subset of a sequence from `offset` up to `length` elements. Will iterate at most offset+length times. Play: [https://go.dev/play/p/r-6FdqOL28Z](https://go.dev/play/p/r-6FdqOL28Z)

### Example: Subset

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4, 5})

	result := Subset(list, 2, 3)

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[2 3 4]
```

## Sum

```go
func Sum[T constraints.Float | constraints.Integer | constraints.Complex](collection iter.Seq[T]) T
```

Sum sums the values in a collection. If collection is empty 0 is returned. Will iterate through the entire sequence. Play: [https://go.dev/play/p/nHbGFOEIeTa](https://go.dev/play/p/nHbGFOEIeTa)

### Example: Sum

```go
{
	ints := slices.Values([]int{1, 2, 3, 4, 5})

	sum := Sum(ints)

	fmt.Printf("%v", sum)

}
```

Output:

```text
15
```

## SumBy

```go
func SumBy[T any, R constraints.Float | constraints.Integer | constraints.Complex](collection iter.Seq[T], transform func(item T) R) R
```

SumBy summarizes the values in a collection using the given return value from the iteration function. If collection is empty 0 is returned. Will iterate through the entire sequence. Play: [https://go.dev/play/p/ZNiqXNMu5QP](https://go.dev/play/p/ZNiqXNMu5QP)

### Example: SumBy

```go
{
	ints := slices.Values([]string{"foo", "bar"})

	result := SumBy(ints, func(item string) int {
		return len(item)
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
6
```

## Take

```go
func Take[T any, I ~func(func(T) bool)](collection I, n int) I
```

Take takes the first n elements from a sequence.

### Example: Take

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4, 5})

	result := Take(list, 3)

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[0 1 2]
```

## TakeFilter

```go
func TakeFilter[T any, I ~func(func(T) bool)](collection I, n int, predicate func(item T) bool) I
```

TakeFilter filters elements and takes the first n elements that match the predicate. Equivalent to calling Take(Filter(...)), but more efficient as it stops after finding n matches. Play: [https://go.dev/play/p/Db68Bhu4MCA](https://go.dev/play/p/Db68Bhu4MCA)

### Example: TakeFilter

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 5, 6})

	result := TakeFilter(list, 2, func(val int) bool {
		return val%2 == 0
	})

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[2 4]
```

## TakeFilterI

```go
func TakeFilterI[T any, I ~func(func(T) bool)](collection I, n int, predicate func(item T, index int) bool) I
```

TakeFilterI filters elements and takes the first n elements that match the predicate. Equivalent to calling Take(FilterI(...)), but more efficient as it stops after finding n matches.

### Example: TakeFilterI

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 5, 6})

	result := TakeFilterI(list, 2, func(val, index int) bool {
		return val%2 == 0 && index < 4
	})

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[2 4]
```

## TakeWhile

```go
func TakeWhile[T any, I ~func(func(T) bool)](collection I, predicate func(item T) bool) I
```

TakeWhile takes elements from the beginning of a sequence while the predicate returns true.

### Example: TakeWhile

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4, 5})

	result := TakeWhile(list, func(val int) bool {
		return val < 3
	})

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[0 1 2]
```

## Times

```go
func Times[T any](count int, callback func(index int) T) iter.Seq[T]
```

Times invokes callback n times and returns a sequence of results. The transform is invoked with index as argument. Play: [https://go.dev/play/p/0W4IRzQuCEc](https://go.dev/play/p/0W4IRzQuCEc)

### Example: Times

```go
{
	result := Times(3, func(i int) string {
		return strconv.FormatInt(int64(i), 10)
	})

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[0 1 2]
```

## ToAnySeq

```go
func ToAnySeq[T any](collection iter.Seq[T]) iter.Seq[any]
```

ToAnySeq returns a sequence with all elements mapped to `any` type. Play: [https://go.dev/play/p/ktE4IMXDMxv](https://go.dev/play/p/ktE4IMXDMxv)

## ToPairs

```go
func ToPairs[K comparable, V any](in ...map[K]V) iter.Seq2[K, V]
```

ToPairs transforms a map into a sequence of key/value pairs. Alias of Entries(). Play: [https://go.dev/play/p/N8RbJ5t6H2k](https://go.dev/play/p/N8RbJ5t6H2k)

## ToSeqPtr

```go
func ToSeqPtr[T any](collection iter.Seq[T]) iter.Seq[*T]
```

ToSeqPtr returns a sequence of pointers to each value. Play: [https://go.dev/play/p/70BcKpDcOKm](https://go.dev/play/p/70BcKpDcOKm)

## Trim

```go
func Trim[T comparable, I ~func(func(T) bool)](collection I, cutset ...T) I
```

Trim removes all the leading and trailing cutset from the collection. Will allocate a map large enough to hold all distinct cutset elements. Play: [https://go.dev/play/p/k0VCcilk4V1](https://go.dev/play/p/k0VCcilk4V1)

### Example: Trim

```go
{
	collection := slices.Values([]int{0, 1, 2, 0, 3, 0})

	result := Trim(collection, 0)
	fmt.Printf("Trim with cutset {0}: %v\n", slices.Collect(result))

	words := slices.Values([]string{"  hello  ", "world", "  "})
	result2 := Trim(words, " ")
	fmt.Printf("Trim with string cutset: %v\n", slices.Collect(result2))

	result3 := Trim(collection, 5)
	fmt.Printf("Trim with cutset {5} (not present): %v\n", slices.Collect(result3))

}
```

Output:

```text
Trim with cutset {0}: [1 2 0 3]
Trim with string cutset: [  hello   world   ]
Trim with cutset {5} (not present): [0 1 2 0 3 0]
```

## TrimFirst

```go
func TrimFirst[T comparable, I ~func(func(T) bool)](collection I, cutset ...T) I
```

TrimFirst removes all the leading cutset from the collection. Will allocate a map large enough to hold all distinct cutset elements. Play: [https://go.dev/play/p/4D4Ke5C5MwH](https://go.dev/play/p/4D4Ke5C5MwH)

### Example: TrimFirst

```go
{
	collection := slices.Values([]int{0, 1, 2, 0, 3, 0})

	result := TrimFirst(collection, 0)
	fmt.Printf("TrimFirst with cutset {0}: %v\n", slices.Collect(result))

	words := slices.Values([]string{"  hello  ", "world", "  "})
	result2 := TrimFirst(words, " ")
	fmt.Printf("TrimFirst with string cutset: %v\n", slices.Collect(result2))

	result3 := TrimFirst(collection, 5)
	fmt.Printf("TrimFirst with cutset {5} (not present): %v\n", slices.Collect(result3))

}
```

Output:

```text
TrimFirst with cutset {0}: [1 2 0 3 0]
TrimFirst with string cutset: [  hello   world   ]
TrimFirst with cutset {5} (not present): [0 1 2 0 3 0]
```

## TrimLast

```go
func TrimLast[T comparable, I ~func(func(T) bool)](collection I, cutset ...T) I
```

TrimLast removes all the trailing cutset from the collection. Will allocate a map large enough to hold all distinct cutset elements. Play: [https://go.dev/play/p/GQLhnaeW0gd](https://go.dev/play/p/GQLhnaeW0gd)

### Example: TrimLast

```go
{
	collection := slices.Values([]int{0, 1, 2, 0, 3, 0})

	result := TrimLast(collection, 0)
	fmt.Printf("TrimLast with cutset {0}: %v\n", slices.Collect(result))

	words := slices.Values([]string{"  hello  ", "world", "  "})
	result2 := TrimLast(words, " ")
	fmt.Printf("TrimLast with string cutset: %v\n", slices.Collect(result2))

	result3 := TrimLast(collection, 5)
	fmt.Printf("TrimLast with cutset {5} (not present): %v\n", slices.Collect(result3))

}
```

Output:

```text
TrimLast with cutset {0}: [0 1 2 0 3]
TrimLast with string cutset: [  hello   world   ]
TrimLast with cutset {5} (not present): [0 1 2 0 3 0]
```

## TrimPrefix

```go
func TrimPrefix[T comparable, I ~func(func(T) bool)](collection I, prefix []T) I
```

TrimPrefix removes all the leading prefix from the collection. Play: [https://go.dev/play/p/Pce4zSPnThY](https://go.dev/play/p/Pce4zSPnThY)

### Example: TrimPrefix

```go
{
	collection := slices.Values([]int{1, 2, 1, 2, 3})

	result := TrimPrefix(collection, []int{1, 2})
	fmt.Printf("TrimPrefix with prefix {1,2}: %v\n", slices.Collect(result))

	words := slices.Values([]string{"hello", "hello", "world"})
	result2 := TrimPrefix(words, []string{"hello"})
	fmt.Printf("TrimPrefix with string prefix: %v\n", slices.Collect(result2))

	result3 := TrimPrefix(collection, []int{5, 6})
	fmt.Printf("TrimPrefix with prefix {5,6} (not present): %v\n", slices.Collect(result3))

}
```

Output:

```text
TrimPrefix with prefix {1,2}: [3]
TrimPrefix with string prefix: [world]
TrimPrefix with prefix {5,6} (not present): [1 2 1 2 3]
```

## TrimSuffix

```go
func TrimSuffix[T comparable, I ~func(func(T) bool)](collection I, suffix []T) I
```

TrimSuffix removes all the trailing suffix from the collection. Play: [https://go.dev/play/p/s9nwy9helEi](https://go.dev/play/p/s9nwy9helEi)

### Example: TrimSuffix

```go
{
	collection := slices.Values([]int{1, 2, 1, 2, 3})

	result := TrimSuffix(collection, []int{1, 2})
	fmt.Printf("TrimSuffix with suffix {1,2}: %v\n", slices.Collect(result))

	words := slices.Values([]string{"hello", "world", "test"})
	result2 := TrimSuffix(words, []string{"test"})
	fmt.Printf("TrimSuffix with string suffix: %v\n", slices.Collect(result2))

	result3 := TrimSuffix(collection, []int{5, 6})
	fmt.Printf("TrimSuffix with suffix {5,6} (not present): %v\n", slices.Collect(result3))

}
```

Output:

```text
TrimSuffix with suffix {1,2}: [1 2 1 2 3]
TrimSuffix with string suffix: [hello world]
TrimSuffix with suffix {5,6} (not present): [1 2 1 2 3]
```

## Union

```go
func Union[T comparable, I ~func(func(T) bool)](lists ...I) I
```

Union returns all distinct elements from given collections. Will allocate a map large enough to hold all distinct elements. Long heterogeneous input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/ImIoFNpSUUB](https://go.dev/play/p/ImIoFNpSUUB)

## Uniq

```go
func Uniq[T comparable, I ~func(func(T) bool)](collection I) I
```

Uniq returns a duplicate-free version of a sequence, in which only the first occurrence of each element is kept. The order of result values is determined by the order they occur in the sequence. Will allocate a map large enough to hold all distinct elements. Long heterogeneous input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/D-SenTW-ipj](https://go.dev/play/p/D-SenTW-ipj)

### Example: Uniq

```go
{
	list := slices.Values([]int{1, 2, 2, 1})

	result := Uniq(list)

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[1 2]
```

## UniqBy

```go
func UniqBy[T any, U comparable, I ~func(func(T) bool)](collection I, transform func(item T) U) I
```

UniqBy returns a duplicate-free version of a sequence, in which only the first occurrence of each element is kept. The order of result values is determined by the order they occur in the sequence. A transform function is invoked for each element in the sequence to generate the criterion by which uniqueness is computed. Will allocate a map large enough to hold all distinct transformed elements. Long heterogeneous input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/HKrt3AvwMTR](https://go.dev/play/p/HKrt3AvwMTR)

### Example: UniqBy

```go
{
	list := slices.Values([]int{0, 1, 2, 3, 4, 5})

	result := UniqBy(list, func(i int) int {
		return i % 3
	})

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[0 1 2]
```

## UniqKeys

```go
func UniqKeys[K comparable, V any](in ...map[K]V) iter.Seq[K]
```

UniqKeys creates a sequence of unique keys in the map. Will allocate a map large enough to hold all distinct input keys. Long input sequences with heterogeneous keys can cause excessive memory usage. Play: [https://go.dev/play/p/\_NicwfgAHbO](https://go.dev/play/p/_NicwfgAHbO)

### Example: UniqKeys

```go
{
	kv := map[string]int{"foo": 1, "bar": 2}
	kv2 := map[string]int{"bar": 3}

	result := slices.Collect(UniqKeys(kv, kv2))
	sort.Strings(result)
	fmt.Printf("%v", result)

}
```

Output:

```text
[bar foo]
```

## UniqMap

```go
func UniqMap[T any, R comparable](collection iter.Seq[T], transform func(item T) R) iter.Seq[R]
```

UniqMap manipulates a sequence and transforms it to a sequence of another type with unique values. Will allocate a map large enough to hold all distinct transformed elements. Long heterogeneous input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/7hrfnSxfL-s](https://go.dev/play/p/7hrfnSxfL-s)

### Example: UniqMap

```go
{
	type User struct {
		Name string
		Age  int
	}
	users := slices.Values([]User{{Name: "Alex", Age: 10}, {Name: "Alex", Age: 12}, {Name: "Bob", Age: 11}, {Name: "Alice", Age: 20}})

	result := UniqMap(users, func(u User) string {
		return u.Name
	})

	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[Alex Bob Alice]
```

## UniqMapI

```go
func UniqMapI[T any, R comparable](collection iter.Seq[T], transform func(item T, index int) R) iter.Seq[R]
```

UniqMapI manipulates a sequence and transforms it to a sequence of another type with unique values. Will allocate a map large enough to hold all distinct transformed elements. Long heterogeneous input sequences can cause excessive memory usage. Play: [https://go.dev/play/p/8isgTsyfL-t](https://go.dev/play/p/8isgTsyfL-t)

## UniqValues

```go
func UniqValues[K, V comparable](in ...map[K]V) iter.Seq[V]
```

UniqValues creates a sequence of unique values in the map. Will allocate a map large enough to hold all distinct input values. Long input sequences with heterogeneous values can cause excessive memory usage. Play: [https://go.dev/play/p/QQv4zGrk-fF](https://go.dev/play/p/QQv4zGrk-fF)

### Example: UniqValues

```go
{
	kv := map[string]int{"foo": 1, "bar": 2}
	kv2 := map[string]int{"baz": 2}

	result := slices.Collect(UniqValues(kv, kv2))

	sort.Ints(result)
	fmt.Printf("%v", result)

}
```

Output:

```text
[1 2]
```

## Values

```go
func Values[K comparable, V any](in ...map[K]V) iter.Seq[V]
```

Values creates a sequence of the map values. Play: [https://go.dev/play/p/L9KcJ3h8E4f](https://go.dev/play/p/L9KcJ3h8E4f)

### Example: Values

```go
{
	kv := map[string]int{"foo": 1, "bar": 2}
	kv2 := map[string]int{"baz": 3}

	result := slices.Collect(Values(kv, kv2))

	sort.Ints(result)
	fmt.Printf("%v", result)

}
```

Output:

```text
[1 2 3]
```

## Window

```go
func Window[T any](collection iter.Seq[T], size int) iter.Seq[[]T]
```

Window creates a sequence of sliding windows of a given size. Each window overlaps with the previous one by size-1 elements. This is equivalent to Sliding(collection, size, 1). Play: [https://go.dev/play/p/\_1BzQYtKBhi](https://go.dev/play/p/_1BzQYtKBhi)

### Example: Window

```go
{
	list := slices.Values([]int{1, 2, 3, 4, 5})

	result := Window(list, 3)

	for r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
[1 2 3]
[2 3 4]
[3 4 5]
```

## Without

```go
func Without[T comparable, I ~func(func(T) bool)](collection I, exclude ...T) I
```

Without returns a sequence excluding all given values. Will allocate a map large enough to hold all distinct excludes. Play: [https://go.dev/play/p/LbN55AVBZ7h](https://go.dev/play/p/LbN55AVBZ7h)

## WithoutBy

```go
func WithoutBy[T any, K comparable, I ~func(func(T) bool)](collection I, transform func(item T) K, exclude ...K) I
```

WithoutBy filters a sequence by excluding elements whose extracted keys match any in the exclude list. Returns a sequence containing only the elements whose keys are not in the exclude list. Will allocate a map large enough to hold all distinct excludes. Play: [https://go.dev/play/p/Hm734hnLnLI](https://go.dev/play/p/Hm734hnLnLI)

### Example: WithoutBy

```go
{
	type User struct {
		ID   int
		Name string
	}

	users := values(
		User{ID: 1, Name: "Alice"},
		User{ID: 2, Name: "Bob"},
		User{ID: 3, Name: "Charlie"},
	)

	excludedIDs := []int{2, 3}

	extractID := func(user User) int {
		return user.ID
	}

	filteredUsers := WithoutBy(users, extractID, excludedIDs...)

	fmt.Printf("%v", slices.Collect(filteredUsers))

}
```

Output:

```text
[{1 Alice}]
```

## WithoutNth

```go
func WithoutNth[T any, I ~func(func(T) bool)](collection I, nths ...int) I
```

WithoutNth returns a sequence excluding the nth value. Will allocate a map large enough to hold all distinct nths. Play: [https://go.dev/play/p/KGE7Lpsk18P](https://go.dev/play/p/KGE7Lpsk18P)

## Zip2

```go
func Zip2[A, B any](a iter.Seq[A], b iter.Seq[B]) iter.Seq[lo.Tuple2[A, B]]
```

Zip2 creates a sequence of grouped elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/U5nBWvR8eUZ](https://go.dev/play/p/U5nBWvR8eUZ)

### Example: Zip2

```go
{
	result := Zip2(values("hello"), values(2))
	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[{hello 2}]
```

## Zip3

```go
func Zip3[A, B, C any](a iter.Seq[A], b iter.Seq[B], c iter.Seq[C]) iter.Seq[lo.Tuple3[A, B, C]]
```

Zip3 creates a sequence of grouped elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/V5wL9xY8nQr](https://go.dev/play/p/V5wL9xY8nQr)

### Example: Zip3

```go
{
	result := Zip3(values("hello"), values(2), values(true))
	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[{hello 2 true}]
```

## Zip4

```go
func Zip4[A, B, C, D any](a iter.Seq[A], b iter.Seq[B], c iter.Seq[C], d iter.Seq[D]) iter.Seq[lo.Tuple4[A, B, C, D]]
```

Zip4 creates a sequence of grouped elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/W6xM7zZ9oSt](https://go.dev/play/p/W6xM7zZ9oSt)

### Example: Zip4

```go
{
	result := Zip4(values("hello"), values(2), values(true), values(foo{bar: "bar"}))
	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[{hello 2 true {bar}}]
```

## Zip5

```go
func Zip5[A, B, C, D, E any](a iter.Seq[A], b iter.Seq[B], c iter.Seq[C], d iter.Seq[D], e iter.Seq[E]) iter.Seq[lo.Tuple5[A, B, C, D, E]]
```

Zip5 creates a sequence of grouped elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/X7yN8aA1pUv](https://go.dev/play/p/X7yN8aA1pUv)

### Example: Zip5

```go
{
	result := Zip5(values("hello"), values(2), values(true), values(foo{bar: "bar"}), values(4.2))
	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[{hello 2 true {bar} 4.2}]
```

## Zip6

```go
func Zip6[A, B, C, D, E, F any](a iter.Seq[A], b iter.Seq[B], c iter.Seq[C], d iter.Seq[D], e iter.Seq[E], f iter.Seq[F]) iter.Seq[lo.Tuple6[A, B, C, D, E, F]]
```

Zip6 creates a sequence of grouped elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/Y4mN8bB2cXw](https://go.dev/play/p/Y4mN8bB2cXw)

### Example: Zip6

```go
{
	result := Zip6(values("hello"), values(2), values(true), values(foo{bar: "bar"}), values(4.2), values("plop"))
	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[{hello 2 true {bar} 4.2 plop}]
```

## Zip7

```go
func Zip7[A, B, C, D, E, F, G any](a iter.Seq[A], b iter.Seq[B], c iter.Seq[C], d iter.Seq[D], e iter.Seq[E], f iter.Seq[F], g iter.Seq[G]) iter.Seq[lo.Tuple7[A, B, C, D, E, F, G]]
```

Zip7 creates a sequence of grouped elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/Z9nA8cC3dXw](https://go.dev/play/p/Z9nA8cC3dXw)

### Example: Zip7

```go
{
	result := Zip7(values("hello"), values(2), values(true), values(foo{bar: "bar"}), values(4.2), values("plop"), values(false))
	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[{hello 2 true {bar} 4.2 plop false}]
```

## Zip8

```go
func Zip8[A, B, C, D, E, F, G, H any](a iter.Seq[A], b iter.Seq[B], c iter.Seq[C], d iter.Seq[D], e iter.Seq[E], f iter.Seq[F], g iter.Seq[G], h iter.Seq[H]) iter.Seq[lo.Tuple8[A, B, C, D, E, F, G, H]]
```

Zip8 creates a sequence of grouped elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/0XrQKOk-vw](https://go.dev/play/p/0XrQKOk-vw)

### Example: Zip8

```go
{
	result := Zip8(values("hello"), values(2), values(true), values(foo{bar: "bar"}), values(4.2), values("plop"), values(false), values(42))
	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[{hello 2 true {bar} 4.2 plop false 42}]
```

## Zip9

```go
func Zip9[A, B, C, D, E, F, G, H, I any](a iter.Seq[A], b iter.Seq[B], c iter.Seq[C], d iter.Seq[D], e iter.Seq[E], f iter.Seq[F], g iter.Seq[G], h iter.Seq[H], i iter.Seq[I]) iter.Seq[lo.Tuple9[A, B, C, D, E, F, G, H, I]]
```

Zip9 creates a sequence of grouped elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/1SmFJ5-zr](https://go.dev/play/p/1SmFJ5-zr)

### Example: Zip9

```go
{
	result := Zip9(values("hello"), values(2), values(true), values(foo{bar: "bar"}), values(4.2), values("plop"), values(false), values(42), values("hello world"))
	fmt.Printf("%v", slices.Collect(result))

}
```

Output:

```text
[{hello 2 true {bar} 4.2 plop false 42 hello world}]
```

## ZipBy2

```go
func ZipBy2[A, B, Out any](a iter.Seq[A], b iter.Seq[B], transform func(a A, b B) Out) iter.Seq[Out]
```

ZipBy2 creates a sequence of transformed elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/y03uqMEAi1E](https://go.dev/play/p/y03uqMEAi1E)

## ZipBy3

```go
func ZipBy3[A, B, C, Out any](a iter.Seq[A], b iter.Seq[B], c iter.Seq[C], transform func(a A, b B, c C) Out) iter.Seq[Out]
```

ZipBy3 creates a sequence of transformed elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/3UoHL7-zt](https://go.dev/play/p/3UoHL7-zt)

## ZipBy4

```go
func ZipBy4[A, B, C, D, Out any](a iter.Seq[A], b iter.Seq[B], c iter.Seq[C], d iter.Seq[D], transform func(a A, b B, c C, d D) Out) iter.Seq[Out]
```

ZipBy4 creates a sequence of transformed elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/4VpIM8-zu](https://go.dev/play/p/4VpIM8-zu)

## ZipBy5

```go
func ZipBy5[A, B, C, D, E, Out any](a iter.Seq[A], b iter.Seq[B], c iter.Seq[C], d iter.Seq[D], e iter.Seq[E], transform func(a A, b B, c C, d D, e E) Out) iter.Seq[Out]
```

ZipBy5 creates a sequence of transformed elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/5WqJN9-zv](https://go.dev/play/p/5WqJN9-zv)

## ZipBy6

```go
func ZipBy6[A, B, C, D, E, F, Out any](a iter.Seq[A], b iter.Seq[B], c iter.Seq[C], d iter.Seq[D], e iter.Seq[E], f iter.Seq[F], transform func(a A, b B, c C, d D, e E, f F) Out) iter.Seq[Out]
```

ZipBy6 creates a sequence of transformed elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/6XrKO0-zw](https://go.dev/play/p/6XrKO0-zw)

## ZipBy7

```go
func ZipBy7[A, B, C, D, E, F, G, Out any](a iter.Seq[A], b iter.Seq[B], c iter.Seq[C], d iter.Seq[D], e iter.Seq[E], f iter.Seq[F], g iter.Seq[G], transform func(a A, b B, c C, d D, e E, f F, g G) Out) iter.Seq[Out]
```

ZipBy7 creates a sequence of transformed elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/7YsLP1-zx](https://go.dev/play/p/7YsLP1-zx)

## ZipBy8

```go
func ZipBy8[A, B, C, D, E, F, G, H, Out any](a iter.Seq[A], b iter.Seq[B], c iter.Seq[C], d iter.Seq[D], e iter.Seq[E], f iter.Seq[F], g iter.Seq[G], h iter.Seq[H], transform func(a A, b B, c C, d D, e E, f F, g G, h H) Out) iter.Seq[Out]
```

ZipBy8 creates a sequence of transformed elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/8isgTsyfL-t](https://go.dev/play/p/8isgTsyfL-t)

## ZipBy9

```go
func ZipBy9[A, B, C, D, E, F, G, H, I, Out any](a iter.Seq[A], b iter.Seq[B], c iter.Seq[C], d iter.Seq[D], e iter.Seq[E], f iter.Seq[F], g iter.Seq[G], h iter.Seq[H], i iter.Seq[I], transform func(a A, b B, c C, d D, e E, f F, g G, h H, i I) Out) iter.Seq[Out]
```

ZipBy9 creates a sequence of transformed elements, the first of which contains the first elements of the given sequences, the second of which contains the second elements of the given sequences, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/9jthUzgF-u](https://go.dev/play/p/9jthUzgF-u)
