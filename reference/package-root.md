# github.com/samber/lo

## LowerCaseLettersCharset

```go
var (
	//nolint:revive
	LowerCaseLettersCharset = []rune("abcdefghijklmnopqrstuvwxyz")
	UpperCaseLettersCharset = []rune("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
	LettersCharset          = append(LowerCaseLettersCharset, UpperCaseLettersCharset...)
	NumbersCharset          = []rune("0123456789")
	AlphanumericCharset     = append(LettersCharset, NumbersCharset...)
	SpecialCharset          = []rune("!@#$%^&*()_+-=[]{}|;':\",./<>?")
	AllCharset              = append(AlphanumericCharset, SpecialCharset...)
)
```

## UpperCaseLettersCharset

```go
var (
	//nolint:revive
	LowerCaseLettersCharset = []rune("abcdefghijklmnopqrstuvwxyz")
	UpperCaseLettersCharset = []rune("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
	LettersCharset          = append(LowerCaseLettersCharset, UpperCaseLettersCharset...)
	NumbersCharset          = []rune("0123456789")
	AlphanumericCharset     = append(LettersCharset, NumbersCharset...)
	SpecialCharset          = []rune("!@#$%^&*()_+-=[]{}|;':\",./<>?")
	AllCharset              = append(AlphanumericCharset, SpecialCharset...)
)
```

## LettersCharset

```go
var (
	//nolint:revive
	LowerCaseLettersCharset = []rune("abcdefghijklmnopqrstuvwxyz")
	UpperCaseLettersCharset = []rune("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
	LettersCharset          = append(LowerCaseLettersCharset, UpperCaseLettersCharset...)
	NumbersCharset          = []rune("0123456789")
	AlphanumericCharset     = append(LettersCharset, NumbersCharset...)
	SpecialCharset          = []rune("!@#$%^&*()_+-=[]{}|;':\",./<>?")
	AllCharset              = append(AlphanumericCharset, SpecialCharset...)
)
```

## NumbersCharset

```go
var (
	//nolint:revive
	LowerCaseLettersCharset = []rune("abcdefghijklmnopqrstuvwxyz")
	UpperCaseLettersCharset = []rune("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
	LettersCharset          = append(LowerCaseLettersCharset, UpperCaseLettersCharset...)
	NumbersCharset          = []rune("0123456789")
	AlphanumericCharset     = append(LettersCharset, NumbersCharset...)
	SpecialCharset          = []rune("!@#$%^&*()_+-=[]{}|;':\",./<>?")
	AllCharset              = append(AlphanumericCharset, SpecialCharset...)
)
```

## AlphanumericCharset

```go
var (
	//nolint:revive
	LowerCaseLettersCharset = []rune("abcdefghijklmnopqrstuvwxyz")
	UpperCaseLettersCharset = []rune("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
	LettersCharset          = append(LowerCaseLettersCharset, UpperCaseLettersCharset...)
	NumbersCharset          = []rune("0123456789")
	AlphanumericCharset     = append(LettersCharset, NumbersCharset...)
	SpecialCharset          = []rune("!@#$%^&*()_+-=[]{}|;':\",./<>?")
	AllCharset              = append(AlphanumericCharset, SpecialCharset...)
)
```

## SpecialCharset

```go
var (
	//nolint:revive
	LowerCaseLettersCharset = []rune("abcdefghijklmnopqrstuvwxyz")
	UpperCaseLettersCharset = []rune("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
	LettersCharset          = append(LowerCaseLettersCharset, UpperCaseLettersCharset...)
	NumbersCharset          = []rune("0123456789")
	AlphanumericCharset     = append(LettersCharset, NumbersCharset...)
	SpecialCharset          = []rune("!@#$%^&*()_+-=[]{}|;':\",./<>?")
	AllCharset              = append(AlphanumericCharset, SpecialCharset...)
)
```

## AllCharset

```go
var (
	//nolint:revive
	LowerCaseLettersCharset = []rune("abcdefghijklmnopqrstuvwxyz")
	UpperCaseLettersCharset = []rune("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
	LettersCharset          = append(LowerCaseLettersCharset, UpperCaseLettersCharset...)
	NumbersCharset          = []rune("0123456789")
	AlphanumericCharset     = append(LettersCharset, NumbersCharset...)
	SpecialCharset          = []rune("!@#$%^&*()_+-=[]{}|;':\",./<>?")
	AllCharset              = append(AlphanumericCharset, SpecialCharset...)
)
```

## Assert

```go
var Assert = func(condition bool, message ...string) {
	if condition {
		return
	}

	panicMessage := defaultAssertionFailureMessage
	if len(message) > 0 {
		panicMessage = fmt.Sprintf("%s: %s", defaultAssertionFailureMessage, message[0])
	}
	panic(panicMessage)
}
```

Assert does nothing when the condition is true, otherwise it panics with an optional message. Play: [https://go.dev/play/p/Xv8LLKBMNwI](https://go.dev/play/p/Xv8LLKBMNwI)

## Assertf

```go
var Assertf = func(condition bool, format string, args ...any) {
	if condition {
		return
	}

	panicMessage := fmt.Sprintf("%s: %s", defaultAssertionFailureMessage, fmt.Sprintf(format, args...))
	panic(panicMessage)
}
```

Assertf does nothing when the condition is true, otherwise it panics with a formatted message. Play: [https://go.dev/play/p/TVPEmVcyrdY](https://go.dev/play/p/TVPEmVcyrdY)

## MustChecker

```go
var MustChecker = func(err any, messageArgs ...any) {
	if err == nil {
		return
	}

	switch e := err.(type) {
	case bool:
		if !e {
			message := messageFromMsgAndArgs(messageArgs...)
			if message == "" {
				message = "not ok"
			}

			panic(message)
		}

	case error:
		message := messageFromMsgAndArgs(messageArgs...)
		if message != "" {
			panic(message + ": " + e.Error())
		}
		panic(e.Error())

	default:
		panic("must: invalid err type '" + reflect.TypeOf(err).Name() + "', should either be a bool or an error")
	}
}
```

MustChecker panics if err is error or false.

## Assign

```go
func Assign[K comparable, V any, Map ~map[K]V](maps ...Map) Map
```

Assign merges multiple maps from left to right. Play: [https://go.dev/play/p/VhwfJOyxf5o](https://go.dev/play/p/VhwfJOyxf5o)

### Example: Assign

```go
{
	result := Assign(
		map[string]int{"a": 1, "b": 2},
		map[string]int{"b": 3, "c": 4},
	)

	fmt.Printf("%v %v %v %v", len(result), result["a"], result["b"], result["c"])

}
```

Output:

```text
3 1 3 4
```

## Associate

```go
func Associate[T any, K comparable, V any](collection []T, transform func(item T) (K, V)) map[K]V
```

Associate returns a map containing key-value pairs provided by transform function applied to elements of the given slice. If any of two pairs have the same key the last one gets added to the map. The order of keys in returned map is not specified and is not guaranteed to be the same from the original slice. Play: [https://go.dev/play/p/WHa2CfMO3Lr](https://go.dev/play/p/WHa2CfMO3Lr)

## AssociateI

```go
func AssociateI[T any, K comparable, V any](collection []T, transform func(item T, index int) (K, V)) map[K]V
```

AssociateI returns a map containing key-value pairs provided by transform function applied to elements of the given slice. If any of two pairs have the same key the last one gets added to the map. The order of keys in returned map is not specified and is not guaranteed to be the same from the original slice. Play: [https://go.dev/play/p/Ugmz6S22rRO](https://go.dev/play/p/Ugmz6S22rRO)

## Async

```go
func Async[A any](f func() A) <-chan A
```

Async executes a function in a goroutine and returns the result in a channel. Play: [https://go.dev/play/p/uo35gosuTLw](https://go.dev/play/p/uo35gosuTLw)

## Async0

```go
func Async0(f func()) <-chan struct{}
```

Async0 executes a function in a goroutine and returns a channel set once the function finishes. Play: [https://go.dev/play/p/tNqf1cClG\_o](https://go.dev/play/p/tNqf1cClG_o)

## Async1

```go
func Async1[A any](f func() A) <-chan A
```

Async1 is an alias to Async. Play: [https://go.dev/play/p/RBQWtIn4PsF](https://go.dev/play/p/RBQWtIn4PsF)

## Async2

```go
func Async2[A, B any](f func() (A, B)) <-chan Tuple2[A, B]
```

Async2 has the same behavior as Async, but returns the 2 results as a tuple inside the channel. Play: [https://go.dev/play/p/5SzzDjssXOH](https://go.dev/play/p/5SzzDjssXOH)

## Async3

```go
func Async3[A, B, C any](f func() (A, B, C)) <-chan Tuple3[A, B, C]
```

Async3 has the same behavior as Async, but returns the 3 results as a tuple inside the channel. Play: [https://go.dev/play/p/cZpZsDXNmlx](https://go.dev/play/p/cZpZsDXNmlx)

## Async4

```go
func Async4[A, B, C, D any](f func() (A, B, C, D)) <-chan Tuple4[A, B, C, D]
```

Async4 has the same behavior as Async, but returns the 4 results as a tuple inside the channel. Play: [https://go.dev/play/p/9X5O2VrLzkR](https://go.dev/play/p/9X5O2VrLzkR)

## Async5

```go
func Async5[A, B, C, D, E any](f func() (A, B, C, D, E)) <-chan Tuple5[A, B, C, D, E]
```

Async5 has the same behavior as Async, but returns the 5 results as a tuple inside the channel. Play: [https://go.dev/play/p/MqnUJpkmopA](https://go.dev/play/p/MqnUJpkmopA)

## Async6

```go
func Async6[A, B, C, D, E, F any](f func() (A, B, C, D, E, F)) <-chan Tuple6[A, B, C, D, E, F]
```

Async6 has the same behavior as Async, but returns the 6 results as a tuple inside the channel. Play: [https://go.dev/play/p/kM1X67JPdSP](https://go.dev/play/p/kM1X67JPdSP)

## Attempt

```go
func Attempt(maxIteration int, f func(index int) error) (int, error)
```

Attempt invokes a function N times until it returns valid output. Returns either the caught error or nil. When the first argument is less than `1`, the function runs until a successful response is returned. Play: [https://go.dev/play/p/3ggJZ2ZKcMj](https://go.dev/play/p/3ggJZ2ZKcMj)

### Example: Attempt

```go
{
	count1, err1 := Attempt(2, func(i int) error {
		if i == 0 {
			return errors.New("error")
		}

		return nil
	})

	count2, err2 := Attempt(2, func(i int) error {
		if i < 10 {
			return errors.New("error")
		}

		return nil
	})

	fmt.Printf("%v %v\n", count1, err1)
	fmt.Printf("%v %v\n", count2, err2)

}
```

Output:

```text
2 <nil>
2 error
```

## AttemptWhile

```go
func AttemptWhile(maxIteration int, f func(int) (error, bool)) (int, error)
```

AttemptWhile invokes a function N times until it returns valid output. Returns either the caught error or nil, along with a bool value to determine whether the function should be invoked again. It will terminate the invoke immediately if the second return value is false. When the first argument is less than `1`, the function runs until a successful response is returned. Play: [https://go.dev/play/p/1VS7HxlYMOG](https://go.dev/play/p/1VS7HxlYMOG)

## AttemptWhileWithDelay

```go
func AttemptWhileWithDelay(maxIteration int, delay time.Duration, f func(int, time.Duration) (error, bool)) (int, time.Duration, error)
```

AttemptWhileWithDelay invokes a function N times until it returns valid output, with a pause between each call. Returns either the caught error or nil, along with a bool value to determine whether the function should be invoked again. It will terminate the invoke immediately if the second return value is false. When the first argument is less than `1`, the function runs until a successful response is returned. Play: [https://go.dev/play/p/mhufUjJfLEF](https://go.dev/play/p/mhufUjJfLEF)

## AttemptWithDelay

```go
func AttemptWithDelay(maxIteration int, delay time.Duration, f func(index int, duration time.Duration) error) (int, time.Duration, error)
```

AttemptWithDelay invokes a function N times until it returns valid output, with a pause between each call. Returns either the caught error or nil. When the first argument is less than `1`, the function runs until a successful response is returned. Play: [https://go.dev/play/p/tVs6CygC7m1](https://go.dev/play/p/tVs6CygC7m1)

### Example: AttemptWithDelay

```go
{
	count1, time1, err1 := AttemptWithDelay(2, time.Millisecond, func(i int, _ time.Duration) error {
		if i == 0 {
			return errors.New("error")
		}

		return nil
	})

	count2, time2, err2 := AttemptWithDelay(2, time.Millisecond, func(i int, _ time.Duration) error {
		if i < 10 {
			return errors.New("error")
		}

		return nil
	})

	fmt.Printf("%v %t %v\n", count1, time1 >= time.Millisecond, err1)
	fmt.Printf("%v %t %v\n", count2, time2 >= time.Millisecond, err2)

}
```

Output:

```text
2 true <nil>
2 true error
```

## Buffer

```go
func Buffer[T any](ch <-chan T, size int) (collection []T, length int, readTime time.Duration, ok bool)
```

Buffer creates a slice of n elements from a channel. Returns the slice and the slice length. @TODO: we should probably provide a helper that reuses the same buffer. Play: [https://go.dev/play/p/gPQ-6xmcKQI](https://go.dev/play/p/gPQ-6xmcKQI)

## BufferWithContext

```go
func BufferWithContext[T any](ctx context.Context, ch <-chan T, size int) (collection []T, length int, readTime time.Duration, ok bool)
```

BufferWithContext creates a slice of n elements from a channel, with context. Returns the slice and the slice length. @TODO: we should probably provide a helper that reuses the same buffer. Play: [https://go.dev/play/p/oRfOyJWK9YF](https://go.dev/play/p/oRfOyJWK9YF)

## BufferWithTimeout

```go
func BufferWithTimeout[T any](ch <-chan T, size int, timeout time.Duration) (collection []T, length int, readTime time.Duration, ok bool)
```

BufferWithTimeout creates a slice of n elements from a channel, with timeout. Returns the slice and the slice length. Play: [https://go.dev/play/p/sxyEM3koo4n](https://go.dev/play/p/sxyEM3koo4n)

## CamelCase

```go
func CamelCase(str string) string
```

CamelCase converts string to camel case. Play: [https://go.dev/play/p/4JNDzaMwXkm](https://go.dev/play/p/4JNDzaMwXkm)

## CamelCaseWithLanguage

```go
func CamelCaseWithLanguage(str string, tag language.Tag) string
```

CamelCaseWithLanguage converts string to camel case using language-aware casing. This matters for languages such as Turkish where the uppercase of "i" is "İ", not "I".

## Capitalize

```go
func Capitalize(str string) string
```

Capitalize converts the first character of string to upper case and the remaining to lower case. Play: [https://go.dev/play/p/uLTZZQXqnsa](https://go.dev/play/p/uLTZZQXqnsa)

## CapitalizeWithLanguage

```go
func CapitalizeWithLanguage(str string, tag language.Tag) string
```

CapitalizeWithLanguage converts the first character of string to upper case and the remaining to lower case, using language-aware title casing. This matters for languages such as Turkish where the uppercase of "i" is "İ", not "I".

## ChannelDispatcher

```go
func ChannelDispatcher[T any](stream <-chan T, count, channelBufferCap int, strategy DispatchingStrategy[T]) []<-chan T
```

ChannelDispatcher distributes messages from input channels into N child channels. Close events are propagated to children. Underlying channels can have a fixed buffer capacity or be unbuffered when cap is 0. Play: [https://go.dev/play/p/UZGu2wVg3J2](https://go.dev/play/p/UZGu2wVg3J2)

## ChannelToSlice

```go
func ChannelToSlice[T any](ch <-chan T) []T
```

ChannelToSlice returns a slice built from channel items. Blocks until channel closes. Play: [https://go.dev/play/p/lIbSY3QmiEg](https://go.dev/play/p/lIbSY3QmiEg)

## Chunk

```go
func Chunk[T any, Slice ~[]T](collection Slice, size int) []Slice
```

Chunk returns a slice of elements split into groups of length size. If the slice can't be split evenly, the final chunk will be the remaining elements. Play: [https://go.dev/play/p/kEMkFbdu85g](https://go.dev/play/p/kEMkFbdu85g)

### Example: Chunk

```go
{
	list := []int{0, 1, 2, 3, 4}

	result := Chunk(list, 2)

	for _, item := range result {
		fmt.Printf("%v\n", item)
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
func ChunkEntries[K comparable, V any](m map[K]V, size int) []map[K]V
```

ChunkEntries splits a map into a slice of elements in groups of length equal to its size. If the map cannot be split evenly, the final chunk will contain the remaining elements. Play: [https://go.dev/play/p/X\_YQL6mmoD-](https://go.dev/play/p/X_YQL6mmoD-)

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

	for i := range result {
		fmt.Printf("%d\n", len(result[i]))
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
func ChunkString[T ~string](str T, size int) []T
```

ChunkString returns a slice of strings split into groups of length size. If the string can't be split evenly, the final chunk will be the remaining characters. Play: [https://go.dev/play/p/\_\_FLTuJVz54](https://go.dev/play/p/__FLTuJVz54)

Note: lo.ChunkString and lo.Chunk functions behave inconsistently for empty input: lo.ChunkString("", n) returns \[""] instead of \[]. See [https://github.com/samber/lo/issues/788](https://github.com/samber/lo/issues/788)

### Example: ChunkString

```go
{
	result1 := ChunkString("123456", 2)
	result2 := ChunkString("1234567", 2)
	result3 := ChunkString("", 2)
	result4 := ChunkString("1", 2)

	fmt.Printf("%v\n", result1)
	fmt.Printf("%v\n", result2)
	fmt.Printf("%v\n", result3)
	fmt.Printf("%v\n", result4)

}
```

Output:

```text
[12 34 56]
[12 34 56 7]
[]
[1]
```

## Clamp

```go
func Clamp[T constraints.Ordered](value, mIn, mAx T) T
```

Clamp clamps number within the inclusive lower and upper bounds. Play: [https://go.dev/play/p/RU4lJNC2hlI](https://go.dev/play/p/RU4lJNC2hlI)

### Example: Clamp

```go
{
	result1 := Clamp(0, -10, 10)
	result2 := Clamp(-42, -10, 10)
	result3 := Clamp(42, -10, 10)

	fmt.Printf("%v\n", result1)
	fmt.Printf("%v\n", result2)
	fmt.Printf("%v\n", result3)

}
```

Output:

```text
0
-10
10
```

## Clone

```go
func Clone[T any, Slice ~[]T](collection Slice) Slice
```

Clone returns a shallow copy of the collection. Play: [https://go.dev/play/p/66LJ2wAF0rN](https://go.dev/play/p/66LJ2wAF0rN)

### Example: Clone

```go
{
	input := []int{1, 2, 3, 4, 5}

	output := Clone(input)
	input[0] = 42

	fmt.Printf("%v", output)

}
```

Output:

```text
[1 2 3 4 5]
```

## Coalesce

```go
func Coalesce[T comparable](values ...T) (T, bool)
```

Coalesce returns the first non-empty arguments. Arguments must be comparable. Play: [https://go.dev/play/p/Gyo9otyvFHH](https://go.dev/play/p/Gyo9otyvFHH)

## CoalesceMap

```go
func CoalesceMap[K comparable, V any](v ...map[K]V) (map[K]V, bool)
```

CoalesceMap returns the first non-zero map. Play: [https://go.dev/play/p/Gyo9otyvFHH](https://go.dev/play/p/Gyo9otyvFHH)

## CoalesceMapOrEmpty

```go
func CoalesceMapOrEmpty[K comparable, V any](v ...map[K]V) map[K]V
```

CoalesceMapOrEmpty returns the first non-zero map. Play: [https://go.dev/play/p/Gyo9otyvFHH](https://go.dev/play/p/Gyo9otyvFHH)

## CoalesceOrEmpty

```go
func CoalesceOrEmpty[T comparable](v ...T) T
```

CoalesceOrEmpty returns the first non-empty arguments. Arguments must be comparable. Play: [https://go.dev/play/p/Gyo9otyvFHH](https://go.dev/play/p/Gyo9otyvFHH)

## CoalesceSlice

```go
func CoalesceSlice[T any](v ...[]T) ([]T, bool)
```

CoalesceSlice returns the first non-zero slice. Play: [https://go.dev/play/p/Gyo9otyvFHH](https://go.dev/play/p/Gyo9otyvFHH)

## CoalesceSliceOrEmpty

```go
func CoalesceSliceOrEmpty[T any](v ...[]T) []T
```

CoalesceSliceOrEmpty returns the first non-zero slice. Play: [https://go.dev/play/p/Gyo9otyvFHH](https://go.dev/play/p/Gyo9otyvFHH)

## Compact

```go
func Compact[T comparable, Slice ~[]T](collection Slice) Slice
```

Compact returns a slice of all non-zero elements. Play: [https://go.dev/play/p/tXiy-iK6PAc](https://go.dev/play/p/tXiy-iK6PAc)

### Example: Compact

```go
{
	list := []string{"", "foo", "", "bar", ""}

	result := Compact(list)

	fmt.Printf("%v", result)

}
```

Output:

```text
[foo bar]
```

## Concat

```go
func Concat[T any, Slice ~[]T](collections ...Slice) Slice
```

Concat returns a new slice containing all the elements in collections. Concat conserves the order of the elements. See also: Flatten, Union. Play: [https://go.dev/play/p/Ux2UuR2xpRK](https://go.dev/play/p/Ux2UuR2xpRK)

### Example: Concat

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	result := Concat(list, list)

	fmt.Printf("%v", result)

}
```

Output:

```text
[0 1 2 3 4 5 0 1 2 3 4 5]
```

## Contains

```go
func Contains[T comparable](collection []T, element T) bool
```

Contains returns true if an element is present in a collection. Play: [https://go.dev/play/p/W1EvyqY6t9j](https://go.dev/play/p/W1EvyqY6t9j)

## ContainsBy

```go
func ContainsBy[T any](collection []T, predicate func(item T) bool) bool
```

ContainsBy returns true if predicate function return true. Play: [https://go.dev/play/p/W1EvyqY6t9j](https://go.dev/play/p/W1EvyqY6t9j)

## Count

```go
func Count[T comparable](collection []T, value T) int
```

Count counts the number of elements in the collection that equal value. Play: [https://go.dev/play/p/Y3FlK54yveC](https://go.dev/play/p/Y3FlK54yveC)

### Example: Count

```go
{
	list := []int{0, 1, 2, 3, 4, 5, 0, 1, 2, 3}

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
func CountBy[T any](collection []T, predicate func(item T) bool) int
```

CountBy counts the number of elements in the collection for which predicate is true. Play: [https://go.dev/play/p/5GMQP5vNT4q](https://go.dev/play/p/5GMQP5vNT4q)

### Example: CountBy

```go
{
	list := []int{0, 1, 2, 3, 4, 5, 0, 1, 2, 3}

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

## CountByErr

```go
func CountByErr[T any](collection []T, predicate func(item T) (bool, error)) (int, error)
```

CountByErr counts the number of elements in the collection for which predicate is true. It returns the first error returned by the predicate. Play: [https://go.dev/play/p/7BnyPhpG6lW](https://go.dev/play/p/7BnyPhpG6lW)

### Example: CountByErr

```go
{
	list := []int{0, 1, 2, 3, 4, 5, 0, 1, 2, 3}

	_, err := CountByErr(list, func(i int) (bool, error) {
		if i == 3 {
			return false, errors.New("number 3 is not allowed")
		}
		return i < 4, nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
number 3 is not allowed
```

## CountValues

```go
func CountValues[T comparable](collection []T) map[T]int
```

CountValues counts the number of each element in the collection. Play: [https://go.dev/play/p/-p-PyLT4dfy](https://go.dev/play/p/-p-PyLT4dfy)

### Example: CountValues

```go
{
	result1 := CountValues([]int{})
	result2 := CountValues([]int{1, 2})
	result3 := CountValues([]int{1, 2, 2})
	result4 := CountValues([]string{"foo", "bar", ""})
	result5 := CountValues([]string{"foo", "bar", "bar"})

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
func CountValuesBy[T any, U comparable](collection []T, transform func(item T) U) map[U]int
```

CountValuesBy counts the number of each element returned from transform function. Is equivalent to chaining lo.Map and lo.CountValues. Play: [https://go.dev/play/p/2U0dG1SnOmS](https://go.dev/play/p/2U0dG1SnOmS)

### Example: CountValuesBy

```go
{
	isEven := func(v int) bool {
		return v%2 == 0
	}

	result1 := CountValuesBy([]int{}, isEven)
	result2 := CountValuesBy([]int{1, 2}, isEven)
	result3 := CountValuesBy([]int{1, 2, 2}, isEven)

	length := func(v string) int {
		return len(v)
	}

	result4 := CountValuesBy([]string{"foo", "bar", ""}, length)
	result5 := CountValuesBy([]string{"foo", "bar", "bar"}, length)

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
func CrossJoin2[A, B any](listA []A, listB []B) []Tuple2[A, B]
```

CrossJoin2 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/LSRL5DmdPag](https://go.dev/play/p/LSRL5DmdPag)

### Example: CrossJoin2

```go
{
	result := CrossJoin2([]string{"a", "b"}, []int{1, 2, 3, 4})
	for _, r := range result {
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
func CrossJoin3[A, B, C any](listA []A, listB []B, listC []C) []Tuple3[A, B, C]
```

CrossJoin3 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/2WGeHyJj4fK](https://go.dev/play/p/2WGeHyJj4fK)

### Example: CrossJoin3

```go
{
	result := CrossJoin3([]string{"a", "b"}, []int{1, 2, 3, 4}, []bool{true, false})
	for _, r := range result {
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
func CrossJoin4[A, B, C, D any](listA []A, listB []B, listC []C, listD []D) []Tuple4[A, B, C, D]
```

CrossJoin4 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/6XhKjLmMnNp](https://go.dev/play/p/6XhKjLmMnNp)

### Example: CrossJoin4

```go
{
	result := CrossJoin4([]string{"a", "b"}, []int{1, 2, 3, 4}, []bool{true, false}, []foo{{bar: "bar"}})
	for _, r := range result {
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
func CrossJoin5[A, B, C, D, E any](listA []A, listB []B, listC []C, listD []D, listE []E) []Tuple5[A, B, C, D, E]
```

CrossJoin5 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/7oPqRsTuVwX](https://go.dev/play/p/7oPqRsTuVwX)

### Example: CrossJoin5

```go
{
	result := CrossJoin5([]string{"a", "b"}, []int{1, 2, 3, 4}, []bool{true, false}, []foo{{bar: "bar"}}, []float64{4.2})
	for _, r := range result {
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
func CrossJoin6[A, B, C, D, E, F any](listA []A, listB []B, listC []C, listD []D, listE []E, listF []F) []Tuple6[A, B, C, D, E, F]
```

CrossJoin6 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/8yZ1aB2cD3e](https://go.dev/play/p/8yZ1aB2cD3e)

### Example: CrossJoin6

```go
{
	result := CrossJoin6([]string{"a", "b"}, []int{1, 2, 3, 4}, []bool{true, false}, []foo{{bar: "bar"}}, []float64{4.2}, []string{"plop"})
	for _, r := range result {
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
func CrossJoin7[A, B, C, D, E, F, G any](listA []A, listB []B, listC []C, listD []D, listE []E, listF []F, listG []G) []Tuple7[A, B, C, D, E, F, G]
```

CrossJoin7 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/9f4g5h6i7j8](https://go.dev/play/p/9f4g5h6i7j8)

### Example: CrossJoin7

```go
{
	result := CrossJoin7([]string{"a", "b"}, []int{1, 2, 3, 4}, []bool{true, false}, []foo{{bar: "bar"}}, []float64{4.2}, []string{"plop"}, []bool{false})
	for _, r := range result {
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
func CrossJoin8[A, B, C, D, E, F, G, H any](listA []A, listB []B, listC []C, listD []D, listE []E, listF []F, listG []G, listH []H) []Tuple8[A, B, C, D, E, F, G, H]
```

CrossJoin8 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/0k1l2m3n4o5](https://go.dev/play/p/0k1l2m3n4o5)

### Example: CrossJoin8

```go
{
	result := CrossJoin8([]string{"a", "b"}, []int{1, 2, 3, 4}, []bool{true, false}, []foo{{bar: "bar"}}, []float64{4.2}, []string{"plop"}, []bool{false}, []int{42})
	for _, r := range result {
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
func CrossJoin9[A, B, C, D, E, F, G, H, I any](listA []A, listB []B, listC []C, listD []D, listE []E, listF []F, listG []G, listH []H, listI []I) []Tuple9[A, B, C, D, E, F, G, H, I]
```

CrossJoin9 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/6p7q8r9s0t1](https://go.dev/play/p/6p7q8r9s0t1)

### Example: CrossJoin9

```go
{
	result := CrossJoin9([]string{"a", "b"}, []int{1, 2, 3, 4}, []bool{true, false}, []foo{{bar: "bar"}}, []float64{4.2}, []string{"plop"}, []bool{false}, []int{42}, []string{"hello world"})
	for _, r := range result {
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
func CrossJoinBy2[A, B, Out any](listA []A, listB []B, transform func(a A, b B) Out) []Out
```

CrossJoinBy2 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/VLy8iyrPN8X](https://go.dev/play/p/VLy8iyrPN8X)

### Example: CrossJoinBy2

```go
{
	result := CrossJoinBy2([]string{"a", "b"}, []int{1, 2, 3, 4}, func(a string, b int) string {
		return fmt.Sprintf("%v-%v", a, b)
	})
	for _, r := range result {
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
func CrossJoinBy3[A, B, C, Out any](listA []A, listB []B, listC []C, transform func(a A, b B, c C) Out) []Out
```

CrossJoinBy3 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/3z4y5x6w7v8](https://go.dev/play/p/3z4y5x6w7v8)

### Example: CrossJoinBy3

```go
{
	result := CrossJoinBy3([]string{"a", "b"}, []int{1, 2, 3, 4}, []bool{true, false}, func(a string, b int, c bool) string {
		return fmt.Sprintf("%v-%v-%v", a, b, c)
	})
	for _, r := range result {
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
func CrossJoinBy4[A, B, C, D, Out any](listA []A, listB []B, listC []C, listD []D, transform func(a A, b B, c C, d D) Out) []Out
```

CrossJoinBy4 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/8b9c0d1e2f3](https://go.dev/play/p/8b9c0d1e2f3)

### Example: CrossJoinBy4

```go
{
	result := CrossJoinBy4([]string{"a", "b"}, []int{1, 2, 3, 4}, []bool{true, false}, []foo{{bar: "bar"}}, func(a string, b int, c bool, d foo) string {
		return fmt.Sprintf("%v-%v-%v-%v", a, b, c, d)
	})
	for _, r := range result {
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
func CrossJoinBy5[A, B, C, D, E, Out any](listA []A, listB []B, listC []C, listD []D, listE []E, transform func(a A, b B, c C, d D, e E) Out) []Out
```

CrossJoinBy5 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/4g5h6i7j8k9](https://go.dev/play/p/4g5h6i7j8k9)

### Example: CrossJoinBy5

```go
{
	result := CrossJoinBy5([]string{"a", "b"}, []int{1, 2, 3, 4}, []bool{true, false}, []foo{{bar: "bar"}}, []float64{4.2}, func(a string, b int, c bool, d foo, e float64) string {
		return fmt.Sprintf("%v-%v-%v-%v-%v", a, b, c, d, e)
	})
	for _, r := range result {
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
func CrossJoinBy6[A, B, C, D, E, F, Out any](listA []A, listB []B, listC []C, listD []D, listE []E, listF []F, transform func(a A, b B, c C, d D, e E, f F) Out) []Out
```

CrossJoinBy6 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/1l2m3n4o5p6](https://go.dev/play/p/1l2m3n4o5p6)

### Example: CrossJoinBy6

```go
{
	result := CrossJoinBy6([]string{"a", "b"}, []int{1, 2, 3, 4}, []bool{true, false}, []foo{{bar: "bar"}}, []float64{4.2}, []string{"plop"}, func(a string, b int, c bool, d foo, e float64, f string) string {
		return fmt.Sprintf("%v-%v-%v-%v-%v-%v", a, b, c, d, e, f)
	})
	for _, r := range result {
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
func CrossJoinBy7[A, B, C, D, E, F, G, Out any](listA []A, listB []B, listC []C, listD []D, listE []E, listF []F, listG []G, transform func(a A, b B, c C, d D, e E, f F, g G) Out) []Out
```

CrossJoinBy7 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/7q8r9s0t1u2](https://go.dev/play/p/7q8r9s0t1u2)

### Example: CrossJoinBy7

```go
{
	result := CrossJoinBy7([]string{"a", "b"}, []int{1, 2, 3, 4}, []bool{true, false}, []foo{{bar: "bar"}}, []float64{4.2}, []string{"plop"}, []bool{false}, func(a string, b int, c bool, d foo, e float64, f string, g bool) string {
		return fmt.Sprintf("%v-%v-%v-%v-%v-%v-%v", a, b, c, d, e, f, g)
	})
	for _, r := range result {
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
func CrossJoinBy8[A, B, C, D, E, F, G, H, Out any](listA []A, listB []B, listC []C, listD []D, listE []E, listF []F, listG []G, listH []H, transform func(a A, b B, c C, d D, e E, f F, g G, h H) Out) []Out
```

CrossJoinBy8 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/3v4w5x6y7z8](https://go.dev/play/p/3v4w5x6y7z8)

### Example: CrossJoinBy8

```go
{
	result := CrossJoinBy8([]string{"a", "b"}, []int{1, 2, 3, 4}, []bool{true, false}, []foo{{bar: "bar"}}, []float64{4.2}, []string{"plop"}, []bool{false}, []int{42}, func(a string, b int, c bool, d foo, e float64, f string, g bool, h int) string {
		return fmt.Sprintf("%v-%v-%v-%v-%v-%v-%v-%v", a, b, c, d, e, f, g, h)
	})
	for _, r := range result {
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
func CrossJoinBy9[A, B, C, D, E, F, G, H, I, Out any](listA []A, listB []B, listC []C, listD []D, listE []E, listF []F, listG []G, listH []H, listI []I, transform func(a A, b B, c C, d D, e E, f F, g G, h H, i I) Out) []Out
```

CrossJoinBy9 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. Play: [https://go.dev/play/p/9a0b1c2d3e4](https://go.dev/play/p/9a0b1c2d3e4)

### Example: CrossJoinBy9

```go
{
	result := CrossJoinBy9([]string{"a", "b"}, []int{1, 2, 3, 4}, []bool{true, false}, []foo{{bar: "bar"}}, []float64{4.2}, []string{"plop"}, []bool{false}, []int{42}, []string{"hello world"}, func(a string, b int, c bool, d foo, e float64, f string, g bool, h int, i string) string {
		return fmt.Sprintf("%v-%v-%v-%v-%v-%v-%v-%v-%v", a, b, c, d, e, f, g, h, i)
	})
	for _, r := range result {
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

## CrossJoinByErr2

```go
func CrossJoinByErr2[A, B, Out any](listA []A, listB []B, transform func(a A, b B) (Out, error)) ([]Out, error)
```

CrossJoinByErr2 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. It returns the first error returned by the transform function.

### Example: CrossJoinByErr2

```go
{
	result, err := CrossJoinByErr2([]string{"a", "b"}, []int{1, 2}, func(a string, b int) (string, error) {
		if a == "b" {
			return "", errors.New("b not allowed")
		}
		return fmt.Sprintf("%v-%v", a, b), nil
	})
	if err != nil {
		fmt.Printf("error: %v\n", err)
		return
	}
	for _, r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
error: b not allowed
```

## CrossJoinByErr3

```go
func CrossJoinByErr3[A, B, C, Out any](listA []A, listB []B, listC []C, transform func(a A, b B, c C) (Out, error)) ([]Out, error)
```

CrossJoinByErr3 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. It returns the first error returned by the transform function.

## CrossJoinByErr4

```go
func CrossJoinByErr4[A, B, C, D, Out any](listA []A, listB []B, listC []C, listD []D, transform func(a A, b B, c C, d D) (Out, error)) ([]Out, error)
```

CrossJoinByErr4 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. It returns the first error returned by the transform function.

## CrossJoinByErr5

```go
func CrossJoinByErr5[A, B, C, D, E, Out any](listA []A, listB []B, listC []C, listD []D, listE []E, transform func(a A, b B, c C, d D, e E) (Out, error)) ([]Out, error)
```

CrossJoinByErr5 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. It returns the first error returned by the transform function.

## CrossJoinByErr6

```go
func CrossJoinByErr6[A, B, C, D, E, F, Out any](listA []A, listB []B, listC []C, listD []D, listE []E, listF []F, transform func(a A, b B, c C, d D, e E, f F) (Out, error)) ([]Out, error)
```

CrossJoinByErr6 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. It returns the first error returned by the transform function.

## CrossJoinByErr7

```go
func CrossJoinByErr7[A, B, C, D, E, F, G, Out any](listA []A, listB []B, listC []C, listD []D, listE []E, listF []F, listG []G, transform func(a A, b B, c C, d D, e E, f F, g G) (Out, error)) ([]Out, error)
```

CrossJoinByErr7 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. It returns the first error returned by the transform function.

## CrossJoinByErr8

```go
func CrossJoinByErr8[A, B, C, D, E, F, G, H, Out any](listA []A, listB []B, listC []C, listD []D, listE []E, listF []F, listG []G, listH []H, transform func(a A, b B, c C, d D, e E, f F, g G, h H) (Out, error)) ([]Out, error)
```

CrossJoinByErr8 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. It returns the first error returned by the transform function.

## CrossJoinByErr9

```go
func CrossJoinByErr9[A, B, C, D, E, F, G, H, I, Out any](listA []A, listB []B, listC []C, listD []D, listE []E, listF []F, listG []G, listH []H, listI []I, transform func(a A, b B, c C, d D, e E, f F, g G, h H, i I) (Out, error)) ([]Out, error)
```

CrossJoinByErr9 combines every item from one list with every item from others. It is the cartesian product of lists received as arguments. The transform function is used to create the output values. Returns an empty list if a list is empty. It returns the first error returned by the transform function.

## Cut

```go
func Cut[T comparable, Slice ~[]T](collection, separator Slice) (before, after Slice, found bool)
```

Cut slices collection around the first instance of separator, returning the part of collection before and after separator. The found result reports whether separator appears in collection. If separator does not appear in s, cut returns collection, empty slice of \[]T, false. Play: [https://go.dev/play/p/GiL3qhpIP3f](https://go.dev/play/p/GiL3qhpIP3f)

### Example: Cut

```go
{
	collection := []string{"a", "b", "c", "d", "e", "f", "g"}

	before, after, found := Cut(collection, []string{"b", "c", "d"})
	fmt.Printf("Before: %v, After: %v, Found: %t\n", before, after, found)

	before2, after2, found2 := Cut(collection, []string{"z"})
	fmt.Printf("Before: %v, After: %v, Found: %t\n", before2, after2, found2)

	before3, after3, found3 := Cut(collection, []string{"a", "b"})
	fmt.Printf("Before: %v, After: %v, Found: %t\n", before3, after3, found3)

}
```

Output:

```text
Before: [a], After: [e f g], Found: true
Before: [a b c d e f g], After: [], Found: false
Before: [], After: [c d e f g], Found: true
```

## CutPrefix

```go
func CutPrefix[T comparable, Slice ~[]T](collection, separator Slice) (after Slice, found bool)
```

CutPrefix returns collection without the provided leading prefix \[]T and reports whether it found the prefix. If s doesn't start with prefix, CutPrefix returns collection, false. If prefix is the empty \[]T, CutPrefix returns collection, true. Play: [https://go.dev/play/p/P1scQj53aFa](https://go.dev/play/p/P1scQj53aFa)

### Example: CutPrefix

```go
{
	collection := []string{"a", "b", "c", "d", "e", "f", "g"}

	after, found := CutPrefix(collection, []string{"a", "b", "c"})
	fmt.Printf("After: %v, Found: %t\n", after, found)

	after2, found2 := CutPrefix(collection, []string{"b"})
	fmt.Printf("After: %v, Found: %t\n", after2, found2)

	after3, found3 := CutPrefix(collection, []string{})
	fmt.Printf("After: %v, Found: %t\n", after3, found3)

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
func CutSuffix[T comparable, Slice ~[]T](collection, separator Slice) (before Slice, found bool)
```

CutSuffix returns collection without the provided ending suffix \[]T and reports whether it found the suffix. If s doesn't end with suffix, CutSuffix returns collection, false. If suffix is the empty \[]T, CutSuffix returns collection, true. Play: [https://go.dev/play/p/7FKfBFvPTaT](https://go.dev/play/p/7FKfBFvPTaT)

### Example: CutSuffix

```go
{
	collection := []string{"a", "b", "c", "d", "e", "f", "g"}

	before, found := CutSuffix(collection, []string{"f", "g"})
	fmt.Printf("Before: %v, Found: %t\n", before, found)

	before2, found2 := CutSuffix(collection, []string{"b"})
	fmt.Printf("Before: %v, Found: %t\n", before2, found2)

	before3, found3 := CutSuffix(collection, []string{})
	fmt.Printf("Before: %v, Found: %t\n", before3, found3)

}
```

Output:

```text
Before: [a b c d e], Found: true
Before: [a b c d e f g], Found: false
Before: [a b c d e f g], Found: true
```

## Difference

```go
func Difference[T comparable, Slice ~[]T](list1, list2 Slice) (Slice, Slice)
```

Difference returns the difference between two collections. The first value is the collection of elements absent from list2. The second value is the collection of elements absent from list1. Play: [https://go.dev/play/p/pKE-JgzqRpz](https://go.dev/play/p/pKE-JgzqRpz)

## DispatchingStrategyFirst

```go
func DispatchingStrategyFirst[T any](msg T, index uint64, channels []<-chan T) int
```

DispatchingStrategyFirst distributes messages in the first non-full channel. If the capacity of the first channel is exceeded, the second channel will be selected and so on. Play: [https://go.dev/play/p/OrJCvOmk42f](https://go.dev/play/p/OrJCvOmk42f)

## DispatchingStrategyLeast

```go
func DispatchingStrategyLeast[T any](msg T, index uint64, channels []<-chan T) int
```

DispatchingStrategyLeast distributes messages in the emptiest channel. Play: [https://go.dev/play/p/ypy0jrRcEe7](https://go.dev/play/p/ypy0jrRcEe7)

## DispatchingStrategyMost

```go
func DispatchingStrategyMost[T any](msg T, index uint64, channels []<-chan T) int
```

DispatchingStrategyMost distributes messages in the fullest channel. If the channel capacity is exceeded, the next channel will be selected and so on. Play: [https://go.dev/play/p/erHHone7rF9](https://go.dev/play/p/erHHone7rF9)

## DispatchingStrategyRandom

```go
func DispatchingStrategyRandom[T any](msg T, index uint64, channels []<-chan T) int
```

DispatchingStrategyRandom distributes messages in a random manner. If the channel capacity is exceeded, another random channel will be selected and so on. Play: [https://go.dev/play/p/GEyGn3TdGk4](https://go.dev/play/p/GEyGn3TdGk4)

## DispatchingStrategyRoundRobin

```go
func DispatchingStrategyRoundRobin[T any](msg T, index uint64, channels []<-chan T) int
```

DispatchingStrategyRoundRobin distributes messages in a rotating sequential manner. If the channel capacity is exceeded, the next channel will be selected and so on. Play: [https://go.dev/play/p/UZGu2wVg3J2](https://go.dev/play/p/UZGu2wVg3J2)

## DispatchingStrategyWeightedRandom

```go
func DispatchingStrategyWeightedRandom[T any](weights []int) DispatchingStrategy[T]
```

DispatchingStrategyWeightedRandom distributes messages in a weighted manner. If the channel capacity is exceeded, another random channel will be selected and so on. Play: [https://go.dev/play/p/v0eMh8NZG2L](https://go.dev/play/p/v0eMh8NZG2L)

## Drop

```go
func Drop[T any, Slice ~[]T](collection Slice, n int) Slice
```

Drop drops n elements from the beginning of a slice. Play: [https://go.dev/play/p/JswS7vXRJP2](https://go.dev/play/p/JswS7vXRJP2)

### Example: Drop

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	result := Drop(list, 2)

	fmt.Printf("%v", result)

}
```

Output:

```text
[2 3 4 5]
```

## DropByIndex

```go
func DropByIndex[T any, Slice ~[]T](collection Slice, indexes ...int) Slice
```

DropByIndex drops elements from a slice by the index. A negative index will drop elements from the end of the slice. Play: [https://go.dev/play/p/bPIH4npZRxS](https://go.dev/play/p/bPIH4npZRxS)

### Example: DropByIndex

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	result := DropByIndex(list, 2)

	fmt.Printf("%v", result)

}
```

Output:

```text
[0 1 3 4 5]
```

## DropRight

```go
func DropRight[T any, Slice ~[]T](collection Slice, n int) Slice
```

DropRight drops n elements from the end of a slice. Play: [https://go.dev/play/p/GG0nXkSJJa3](https://go.dev/play/p/GG0nXkSJJa3)

### Example: DropRight

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	result := DropRight(list, 2)

	fmt.Printf("%v", result)

}
```

Output:

```text
[0 1 2 3]
```

## DropRightWhile

```go
func DropRightWhile[T any, Slice ~[]T](collection Slice, predicate func(item T) bool) Slice
```

DropRightWhile drops elements from the end of a slice while the predicate returns true. Play: [https://go.dev/play/p/HBh8pHl-ZZz](https://go.dev/play/p/HBh8pHl-ZZz)

### Example: DropRightWhile

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	result := DropRightWhile(list, func(val int) bool {
		return val > 2
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
[0 1 2]
```

## DropWhile

```go
func DropWhile[T any, Slice ~[]T](collection Slice, predicate func(item T) bool) Slice
```

DropWhile drops elements from the beginning of a slice while the predicate returns true. Play: [https://go.dev/play/p/b\_PYomVQLGy](https://go.dev/play/p/b_PYomVQLGy)

### Example: DropWhile

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	result := DropWhile(list, func(val int) bool {
		return val < 2
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
[2 3 4 5]
```

## Duration

```go
func Duration(callback func()) time.Duration
```

Duration returns the time taken to execute a function. Play: [https://go.dev/play/p/LFhKq2vY9Ty](https://go.dev/play/p/LFhKq2vY9Ty)

## Duration0

```go
func Duration0(callback func()) time.Duration
```

Duration0 returns the time taken to execute a function. Play: [https://go.dev/play/p/HQfbBbAXaFP](https://go.dev/play/p/HQfbBbAXaFP)

## Duration1

```go
func Duration1[A any](callback func() A) (A, time.Duration)
```

Duration1 returns the time taken to execute a function. Play: [https://go.dev/play/p/HQfbBbAXaFP](https://go.dev/play/p/HQfbBbAXaFP)

## Duration10

```go
func Duration10[A, B, C, D, E, F, G, H, I, J any](callback func() (A, B, C, D, E, F, G, H, I, J)) (A, B, C, D, E, F, G, H, I, J, time.Duration)
```

Duration10 returns the time taken to execute a function. Play: [https://go.dev/play/p/Y3n7oJXqJbk](https://go.dev/play/p/Y3n7oJXqJbk)

## Duration2

```go
func Duration2[A, B any](callback func() (A, B)) (A, B, time.Duration)
```

Duration2 returns the time taken to execute a function. Play: [https://go.dev/play/p/HQfbBbAXaFP](https://go.dev/play/p/HQfbBbAXaFP)

## Duration3

```go
func Duration3[A, B, C any](callback func() (A, B, C)) (A, B, C, time.Duration)
```

Duration3 returns the time taken to execute a function. Play: [https://go.dev/play/p/xr863iwkAxQ](https://go.dev/play/p/xr863iwkAxQ)

## Duration4

```go
func Duration4[A, B, C, D any](callback func() (A, B, C, D)) (A, B, C, D, time.Duration)
```

Duration4 returns the time taken to execute a function. Play: [https://go.dev/play/p/xr863iwkAxQ](https://go.dev/play/p/xr863iwkAxQ)

## Duration5

```go
func Duration5[A, B, C, D, E any](callback func() (A, B, C, D, E)) (A, B, C, D, E, time.Duration)
```

Duration5 returns the time taken to execute a function. Play: [https://go.dev/play/p/xr863iwkAxQ](https://go.dev/play/p/xr863iwkAxQ)

## Duration6

```go
func Duration6[A, B, C, D, E, F any](callback func() (A, B, C, D, E, F)) (A, B, C, D, E, F, time.Duration)
```

Duration6 returns the time taken to execute a function. Play: [https://go.dev/play/p/mR4bTQKO-Tf](https://go.dev/play/p/mR4bTQKO-Tf)

## Duration7

```go
func Duration7[A, B, C, D, E, F, G any](callback func() (A, B, C, D, E, F, G)) (A, B, C, D, E, F, G, time.Duration)
```

Duration7 returns the time taken to execute a function. Play: [https://go.dev/play/p/jgIAcBWWInS](https://go.dev/play/p/jgIAcBWWInS)

## Duration8

```go
func Duration8[A, B, C, D, E, F, G, H any](callback func() (A, B, C, D, E, F, G, H)) (A, B, C, D, E, F, G, H, time.Duration)
```

Duration8 returns the time taken to execute a function. Play: [https://go.dev/play/p/T8kxpG1c5Na](https://go.dev/play/p/T8kxpG1c5Na)

## Duration9

```go
func Duration9[A, B, C, D, E, F, G, H, I any](callback func() (A, B, C, D, E, F, G, H, I)) (A, B, C, D, E, F, G, H, I, time.Duration)
```

Duration9 returns the time taken to execute a function. Play: [https://go.dev/play/p/bg9ix2VrZ0j](https://go.dev/play/p/bg9ix2VrZ0j)

## Earliest

```go
func Earliest(times ...time.Time) time.Time
```

Earliest searches the minimum time.Time of a collection. Returns zero value when the collection is empty. Play: [https://go.dev/play/p/pRyy0c6hsBs](https://go.dev/play/p/pRyy0c6hsBs)

### Example: Earliest

```go
{
	now := time.Now()
	past := now.Add(-time.Hour)
	future := now.Add(time.Hour)

	result := Earliest(future, now, past)

	fmt.Printf("%t", result.Equal(past))

}
```

Output:

```text
true
```

## EarliestBy

```go
func EarliestBy[T any](collection []T, iteratee func(item T) time.Time) T
```

EarliestBy searches the minimum time.Time of a collection using the given iteratee function. Returns zero value when the collection is empty. Play: [https://go.dev/play/p/0XvCF6vuLXC](https://go.dev/play/p/0XvCF6vuLXC)

### Example: EarliestBy

```go
{
	type Event struct {
		Name string
		Time time.Time
	}

	now := time.Now()
	events := []Event{
		{Name: "Event A", Time: now.Add(time.Hour)},
		{Name: "Event B", Time: now},
		{Name: "Event C", Time: now.Add(-time.Hour)},
	}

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

## EarliestByErr

```go
func EarliestByErr[T any](collection []T, iteratee func(item T) (time.Time, error)) (T, error)
```

EarliestByErr searches the minimum time.Time of a collection using the given iteratee function. Returns zero value and nil error when the collection is empty. If the iteratee returns an error, iteration stops and the error is returned. Play: [https://go.dev/play/p/zJUBUj7ANvq](https://go.dev/play/p/zJUBUj7ANvq)

### Example: EarliestByErr

```go
{
	type Event struct {
		Name string
		Time time.Time
	}

	now := time.Now()
	events := []Event{
		{Name: "Event A", Time: now.Add(time.Hour)},
		{Name: "Event B", Time: now},
		{Name: "Event C", Time: now.Add(-time.Hour)},
	}

	_, err := EarliestByErr(events, func(event Event) (time.Time, error) {
		if event.Name == "Event B" {
			return time.Time{}, errors.New("event b is not allowed")
		}
		return event.Time, nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
event b is not allowed
```

## ElementsMatch

```go
func ElementsMatch[T comparable, Slice ~[]T](list1, list2 Slice) bool
```

ElementsMatch returns true if lists contain the same set of elements (including empty set). If there are duplicate elements, the number of occurrences in each list should match. The order of elements is not checked. Play: [https://go.dev/play/p/XWSEM4Ic\_t0](https://go.dev/play/p/XWSEM4Ic_t0)

## ElementsMatchBy

```go
func ElementsMatchBy[T any, K comparable](list1, list2 []T, iteratee func(item T) K) bool
```

ElementsMatchBy returns true if lists contain the same set of elements' keys (including empty set). If there are duplicate keys, the number of occurrences in each list should match. The order of elements is not checked. Play: [https://go.dev/play/p/XWSEM4Ic\_t0](https://go.dev/play/p/XWSEM4Ic_t0)

## Ellipsis

```go
func Ellipsis(str string, length int) string
```

Ellipsis trims and truncates a string to a specified length in runes and appends an ellipsis if truncated. The length parameter counts Unicode code points (runes), not bytes, so multi-byte characters such as emoji or CJK ideographs are never split in the middle. Play: [https://go.dev/play/p/qE93rgqe1TW](https://go.dev/play/p/qE93rgqe1TW)

## Empty

```go
func Empty[T any]() T
```

Empty returns the zero value ([https://go.dev/ref/spec#The\_zero\_value](https://go.dev/ref/spec#The_zero_value)). Play: [https://go.dev/play/p/P2sD0PMXw4F](https://go.dev/play/p/P2sD0PMXw4F)

## EmptyableToPtr

```go
func EmptyableToPtr[T any](x T) *T
```

EmptyableToPtr returns a pointer copy of value if it's nonzero. Otherwise, returns nil pointer. Play: [https://go.dev/play/p/P2sD0PMXw4F](https://go.dev/play/p/P2sD0PMXw4F)

## Entries

```go
func Entries[K comparable, V any](in map[K]V) []Entry[K, V]
```

Entries transforms a map into a slice of key/value pairs. Play: [https://go.dev/play/p/\_t4Xe34-Nl5](https://go.dev/play/p/_t4Xe34-Nl5)

### Example: Entries

```go
{
	kv := map[string]int{"foo": 1, "bar": 2, "baz": 3}

	result := Entries(kv)

	sort.Slice(result, func(i, j int) bool {
		return strings.Compare(result[i].Key, result[j].Key) < 0
	})
	fmt.Printf("%v", result)

}
```

Output:

```text
[{bar 2} {baz 3} {foo 1}]
```

## ErrorsAs

```go
func ErrorsAs[T error](err error) (T, bool)
```

ErrorsAs is a shortcut for errors.As(err, &&T). Play: [https://go.dev/play/p/8wk5rH8UfrE](https://go.dev/play/p/8wk5rH8UfrE)

### Example: ErrorsAs

```go
{
	doSomething := func() error {
		return &myError{}
	}

	err := doSomething()

	if rateLimitErr, ok := ErrorsAs[*myError](err); ok {
		fmt.Printf("is type myError, err: %s", rateLimitErr.Error())
	} else {
		fmt.Printf("is not type myError")
	}

}
```

Output:

```text
is type myError, err: my error
```

## Every

```go
func Every[T comparable](collection, subset []T) bool
```

Every returns true if all elements of a subset are contained in a collection or if the subset is empty. Play: [https://go.dev/play/p/W1EvyqY6t9j](https://go.dev/play/p/W1EvyqY6t9j)

## EveryBy

```go
func EveryBy[T any](collection []T, predicate func(item T) bool) bool
```

EveryBy returns true if the predicate returns true for all elements in the collection or if the collection is empty. Play: [https://go.dev/play/p/dn1-vhHsq9x](https://go.dev/play/p/dn1-vhHsq9x)

## FanIn

```go
func FanIn[T any](channelBufferCap int, upstreams ...<-chan T) <-chan T
```

FanIn collects messages from multiple input channels into a single buffered channel. Output messages have no priority. When all upstream channels reach EOF, downstream channel closes. Play: [https://go.dev/play/p/FH8Wq-T04Jb](https://go.dev/play/p/FH8Wq-T04Jb)

## FanOut

```go
func FanOut[T any](count, channelsBufferCap int, upstream <-chan T) []<-chan T
```

FanOut broadcasts all the upstream messages to multiple downstream channels. When upstream channel reaches EOF, downstream channels close. If any downstream channels is full, broadcasting is paused. Play: [https://go.dev/play/p/2LHxcjKX23L](https://go.dev/play/p/2LHxcjKX23L)

## Fill

```go
func Fill[T Clonable[T], Slice ~[]T](collection Slice, initial T) Slice
```

Fill fills elements of a slice with `initial` value. Play: [https://go.dev/play/p/VwR34GzqEub](https://go.dev/play/p/VwR34GzqEub)

### Example: Fill

```go
{
	list := []foo{{"a"}, {"a"}}

	result := Fill(list, foo{"b"})

	fmt.Printf("%v", result)

}
```

Output:

```text
[{b} {b}]
```

## Filter

```go
func Filter[T any, Slice ~[]T](collection Slice, predicate func(item T, index int) bool) Slice
```

Filter iterates over elements of collection, returning a slice of all elements predicate returns true for. Play: [https://go.dev/play/p/Apjg3WeSi7K](https://go.dev/play/p/Apjg3WeSi7K)

### Example: Filter

```go
{
	list := []int64{1, 2, 3, 4}

	result := Filter(list, func(nbr int64, index int) bool {
		return nbr%2 == 0
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
[2 4]
```

## FilterErr

```go
func FilterErr[T any, Slice ~[]T](collection Slice, predicate func(item T, index int) (bool, error)) (Slice, error)
```

FilterErr iterates over elements of collection, returning a slice of all elements predicate returns true for. If the predicate returns an error, iteration stops immediately and returns the error. Play: [https://go.dev/play/p/Apjg3WeSi7K](https://go.dev/play/p/Apjg3WeSi7K)

### Example: FilterErr

```go
{
	list := []int64{1, 2, 3, 4}

	result, err := FilterErr(list, func(nbr int64, index int) (bool, error) {
		if nbr == 3 {
			return false, errors.New("number 3 is not allowed")
		}
		return nbr%2 == 0, nil
	})
	fmt.Printf("%v, %v\n", result, err)

	result, err = FilterErr([]int64{1, 2, 4, 6}, func(nbr int64, index int) (bool, error) {
		return nbr%2 == 0, nil
	})
	fmt.Printf("%v, %v\n", result, err)

}
```

Output:

```text
[], number 3 is not allowed
[2 4 6], <nil>
```

## FilterKeys

```go
func FilterKeys[K comparable, V any](in map[K]V, predicate func(key K, value V) bool) []K
```

FilterKeys transforms a map into a slice based on predicate returns true for specific elements. It is a mix of lo.Filter() and lo.Keys(). Play: [https://go.dev/play/p/OFlKXlPrBAe](https://go.dev/play/p/OFlKXlPrBAe)

### Example: FilterKeys

```go
{
	kv := map[int]string{1: "foo", 2: "bar", 3: "baz"}

	result := FilterKeys(kv, func(k int, v string) bool {
		return v == "foo"
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
[1]
```

## FilterKeysErr

```go
func FilterKeysErr[K comparable, V any](in map[K]V, predicate func(key K, value V) (bool, error)) ([]K, error)
```

FilterKeysErr transforms a map into a slice of keys based on predicate that can return an error. It is a mix of lo.Filter() and lo.Keys() with error handling. If the predicate returns true, the key is added to the result slice. If the predicate returns an error, iteration stops immediately and returns the error. The order of the keys in the input map is not specified. Play: [https://go.dev/play/p/j2gUQzCTu4t](https://go.dev/play/p/j2gUQzCTu4t)

### Example: FilterKeysErr

```go
{
	kv := map[int]string{1: "foo", 2: "bar", 3: "baz"}

	result, err := FilterKeysErr(kv, func(k int, v string) (bool, error) {
		if k == 3 {
			return false, errors.New("key 3 not allowed")
		}
		return v == "foo", nil
	})
	fmt.Printf("%v, %v\n", result, err)

	result, err = FilterKeysErr(kv, func(k int, v string) (bool, error) {
		return v == "bar", nil
	})
	fmt.Printf("%v, %v\n", result, err)

}
```

Output:

```text
[], key 3 not allowed
[2], <nil>
```

## FilterMap

```go
func FilterMap[T, R any](collection []T, callback func(item T, index int) (R, bool)) []R
```

FilterMap returns a slice obtained after both filtering and mapping using the given callback function. The callback function should return two values:

  - the result of the mapping operation and
  - whether the result element should be included or not.

Play: [https://go.dev/play/p/CgHYNUpOd1I](https://go.dev/play/p/CgHYNUpOd1I)

### Example: FilterMap

```go
{
	list := []int64{1, 2, 3, 4}

	result := FilterMap(list, func(nbr int64, index int) (string, bool) {
		return strconv.FormatInt(nbr*2, 10), nbr%2 == 0
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
[4 8]
```

## FilterMapToSlice

```go
func FilterMapToSlice[K comparable, V, R any](in map[K]V, iteratee func(key K, value V) (R, bool)) []R
```

FilterMapToSlice transforms a map into a slice based on specified iteratee. The iteratee returns a value and a boolean. If the boolean is true, the value is added to the result slice. If the boolean is false, the value is not added to the result slice. The order of the keys in the input map is not specified and the order of the keys in the output slice is not guaranteed. Play: [https://go.dev/play/p/jgsD\_Kil9pV](https://go.dev/play/p/jgsD_Kil9pV)

### Example: FilterMapToSlice

```go
{
	kv := map[int]int64{1: 1, 2: 2, 3: 3, 4: 4}

	result := FilterMapToSlice(kv, func(k int, v int64) (string, bool) {
		return fmt.Sprintf("%d_%d", k, v), k%2 == 0
	})

	sort.Strings(result)
	fmt.Printf("%v", result)

}
```

Output:

```text
[2_2 4_4]
```

## FilterMapToSliceErr

```go
func FilterMapToSliceErr[K comparable, V, R any](in map[K]V, iteratee func(key K, value V) (R, bool, error)) ([]R, error)
```

FilterMapToSliceErr transforms a map into a slice based on specified iteratee. The iteratee returns a value, a boolean, and an error. If the boolean is true, the value is added to the result slice. If the boolean is false, the value is not added to the result slice. If an error is returned, iteration stops immediately and returns the error. The order of the keys in the input map is not specified and the order of the keys in the output slice is not guaranteed. Play: [https://go.dev/play/p/YjFEORLBWvk](https://go.dev/play/p/YjFEORLBWvk)

### Example: FilterMapToSliceErr

```go
{
	kv := map[int]int64{1: 1, 2: 2, 3: 3, 4: 4}

	_, err := FilterMapToSliceErr(kv, func(k int, v int64) (string, bool, error) {
		if k == 3 {
			return "", false, errors.New("key 3 is not allowed")
		}
		return fmt.Sprintf("%d_%d", k, v), k%2 == 0, nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
key 3 is not allowed
```

## FilterReject

```go
func FilterReject[T any, Slice ~[]T](collection Slice, predicate func(T, int) bool) (kept, rejected Slice)
```

FilterReject mixes Filter and Reject, this method returns two slices, one for the elements of collection that predicate returns true for and one for the elements that predicate does not return true for. Play: [https://go.dev/play/p/lHSEGSznJjB](https://go.dev/play/p/lHSEGSznJjB)

## FilterSliceToMap

```go
func FilterSliceToMap[T any, K comparable, V any](collection []T, transform func(item T) (K, V, bool)) map[K]V
```

FilterSliceToMap returns a map containing key-value pairs provided by transform function applied to elements of the given slice. If any of two pairs have the same key the last one gets added to the map. The order of keys in returned map is not specified and is not guaranteed to be the same from the original slice. The third return value of the transform function is a boolean that indicates whether the key-value pair should be included in the map. Play: [https://go.dev/play/p/eurMiQEqey2](https://go.dev/play/p/eurMiQEqey2)

### Example: FilterSliceToMap

```go
{
	list := []string{"a", "aa", "aaa"}

	result := FilterSliceToMap(list, func(str string) (string, int, bool) {
		return str, len(str), len(str) > 1
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
map[aa:2 aaa:3]
```

## FilterSliceToMapI

```go
func FilterSliceToMapI[T any, K comparable, V any](collection []T, transform func(item T, index int) (K, V, bool)) map[K]V
```

FilterSliceToMapI returns a map containing key-value pairs provided by transform function applied to elements of the given slice. If any of two pairs have the same key the last one gets added to the map. The order of keys in returned map is not specified and is not guaranteed to be the same from the original slice. The third return value of the transform function is a boolean that indicates whether the key-value pair should be included in the map. Play: [https://go.dev/play/p/mSz\_bUIk9aJ](https://go.dev/play/p/mSz_bUIk9aJ)

## FilterValues

```go
func FilterValues[K comparable, V any](in map[K]V, predicate func(key K, value V) bool) []V
```

FilterValues transforms a map into a slice based on predicate returns true for specific elements. It is a mix of lo.Filter() and lo.Values(). Play: [https://go.dev/play/p/YVD5r\_h-LX-](https://go.dev/play/p/YVD5r_h-LX-)

### Example: FilterValues

```go
{
	kv := map[int]string{1: "foo", 2: "bar", 3: "baz"}

	result := FilterValues(kv, func(k int, v string) bool {
		return v == "foo"
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
[foo]
```

## FilterValuesErr

```go
func FilterValuesErr[K comparable, V any](in map[K]V, predicate func(key K, value V) (bool, error)) ([]V, error)
```

FilterValuesErr transforms a map into a slice of values based on predicate that can return an error. It is a mix of lo.Filter() and lo.Values() with error handling. If the predicate returns true, the value is added to the result slice. If the predicate returns an error, iteration stops immediately and returns the error. The order of the keys in the input map is not specified. Play: [https://go.dev/play/p/hKvHlqLzbdE](https://go.dev/play/p/hKvHlqLzbdE)

### Example: FilterValuesErr

```go
{
	kv := map[int]string{1: "foo", 2: "bar", 3: "baz"}

	result, err := FilterValuesErr(kv, func(k int, v string) (bool, error) {
		if k == 3 {
			return false, errors.New("key 3 not allowed")
		}
		return v == "foo", nil
	})
	fmt.Printf("%v, %v\n", result, err)

	result, err = FilterValuesErr(kv, func(k int, v string) (bool, error) {
		return v == "bar", nil
	})
	fmt.Printf("%v, %v\n", result, err)

}
```

Output:

```text
[], key 3 not allowed
[bar], <nil>
```

## Find

```go
func Find[T any](collection []T, predicate func(item T) bool) (T, bool)
```

Find searches for an element in a slice based on a predicate. Returns element and true if element was found. Play: [https://go.dev/play/p/Eo7W0lvKTky](https://go.dev/play/p/Eo7W0lvKTky)

### Example: Find

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := []User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 35},
	}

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
func FindDuplicates[T comparable, Slice ~[]T](collection Slice) Slice
```

FindDuplicates returns a slice with the first occurrence of each duplicated element in the collection. The order of result values is determined by the order they occur in the collection. Play: [https://go.dev/play/p/muFgL\_XBwoP](https://go.dev/play/p/muFgL_XBwoP)

### Example: FindDuplicates

```go
{
	list := []int{1, 2, 2, 3, 3, 3, 4, 5}

	result := FindDuplicates(list)

	fmt.Printf("%v", result)

}
```

Output:

```text
[2 3]
```

## FindDuplicatesBy

```go
func FindDuplicatesBy[T any, U comparable, Slice ~[]T](collection Slice, iteratee func(item T) U) Slice
```

FindDuplicatesBy returns a slice with the first occurrence of each duplicated element in the collection. The order of result values is determined by the order they occur in the slice. It accepts `iteratee` which is invoked for each element in the slice to generate the criterion by which uniqueness is computed. Play: [https://go.dev/play/p/LKdYdNHuGJG](https://go.dev/play/p/LKdYdNHuGJG)

### Example: FindDuplicatesBy

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := []User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 25},
		{Name: "David", Age: 30},
		{Name: "Eve", Age: 35},
	}

	result := FindDuplicatesBy(users, func(user User) int {
		return user.Age
	})

	fmt.Printf("%d", len(result))

}
```

Output:

```text
2
```

## FindDuplicatesByErr

```go
func FindDuplicatesByErr[T any, U comparable, Slice ~[]T](collection Slice, iteratee func(item T) (U, error)) (Slice, error)
```

FindDuplicatesByErr returns a slice with the first occurrence of each duplicated element in the collection. The order of result values is determined by the order they occur in the slice. It accepts `iteratee` which is invoked for each element in the slice to generate the criterion by which uniqueness is computed. If the iteratee returns an error, iteration stops immediately and the error is returned with a nil slice. Play: [https://go.dev/play/p/HiVILQqdFP0](https://go.dev/play/p/HiVILQqdFP0)

### Example: FindDuplicatesByErr

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := []User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 25},
		{Name: "David", Age: 30},
		{Name: "Eve", Age: 35},
	}

	result, err := FindDuplicatesByErr(users, func(user User) (int, error) {
		if user.Name == "Charlie" {
			return 0, errors.New("charlie is not allowed")
		}
		return user.Age, nil
	})

	fmt.Printf("%d %v", len(result), err)

}
```

Output:

```text
0 charlie is not allowed
```

## FindErr

```go
func FindErr[T any](collection []T, predicate func(item T) (bool, error)) (T, error)
```

FindErr searches for an element in a slice based on a predicate that can return an error. Returns the element and nil error if the element is found. Returns zero value and nil error if the element is not found. If the predicate returns an error, iteration stops immediately and returns zero value and the error. Play: [https://go.dev/play/p/XK-qtpQWXJ9](https://go.dev/play/p/XK-qtpQWXJ9)

### Example: FindErr

```go
{
	result, err := FindErr([]string{"a", "b", "c", "d"}, func(i string) (bool, error) {
		return i == "b", nil
	})
	fmt.Printf("%v %v\n", result, err)

	result, err = FindErr([]string{"foobar"}, func(i string) (bool, error) {
		return i == "b", nil
	})
	fmt.Printf("%v %v\n", result, err)

	result, err = FindErr([]string{"a", "b", "c"}, func(i string) (bool, error) {
		if i == "b" {
			return false, errors.New("b is not allowed")
		}
		return i == "b", nil
	})
	fmt.Printf("%v %v", result, err)

}
```

Output:

```text
b <nil>
 <nil>
 b is not allowed
```

## FindIndexOf

```go
func FindIndexOf[T any](collection []T, predicate func(item T) bool) (T, int, bool)
```

FindIndexOf searches for an element in a slice based on a predicate and returns the index and true. Returns -1 and false if the element is not found. Play: [https://go.dev/play/p/XWSEM4Ic\_t0](https://go.dev/play/p/XWSEM4Ic_t0)

### Example: FindIndexOf

```go
{
	list := []int{1, 2, 3, 4, 5}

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

## FindKey

```go
func FindKey[K, V comparable](object map[K]V, value V) (K, bool)
```

FindKey returns the key of the first value matching. Play: [https://go.dev/play/p/Bg0w1VDPYXx](https://go.dev/play/p/Bg0w1VDPYXx)

### Example: FindKey

```go
{
	users := map[string]int{
		"Alice":   25,
		"Bob":     30,
		"Charlie": 35,
	}

	key, found := FindKey(users, 30)

	fmt.Printf("%s %t", key, found)

}
```

Output:

```text
Bob true
```

## FindKeyBy

```go
func FindKeyBy[K comparable, V any](object map[K]V, predicate func(key K, value V) bool) (K, bool)
```

FindKeyBy returns the key of the first element predicate returns true for. Play: [https://go.dev/play/p/9IbiPElcyo8](https://go.dev/play/p/9IbiPElcyo8)

### Example: FindKeyBy

```go
{
	users := map[string]int{
		"Alice":   25,
		"Bob":     30,
		"Charlie": 35,
	}

	key, found := FindKeyBy(users, func(name string, age int) bool {
		return age > 30
	})

	fmt.Printf("%s %t", key, found)

}
```

Output:

```text
Charlie true
```

## FindLastIndexOf

```go
func FindLastIndexOf[T any](collection []T, predicate func(item T) bool) (T, int, bool)
```

FindLastIndexOf searches for the last element in a slice based on a predicate and returns the index and true. Returns -1 and false if the element is not found. Play: [https://go.dev/play/p/2VhPMiQvX-D](https://go.dev/play/p/2VhPMiQvX-D)

### Example: FindLastIndexOf

```go
{
	list := []int{1, 2, 3, 4, 3, 5}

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
func FindOrElse[T any](collection []T, fallback T, predicate func(item T) bool) T
```

FindOrElse searches for an element in a slice based on a predicate. Returns the element if found or a given fallback value otherwise. Play: [https://go.dev/play/p/Eo7W0lvKTky](https://go.dev/play/p/Eo7W0lvKTky)

### Example: FindOrElse

```go
{
	list := []int{1, 2, 3, 4, 5}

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
func FindUniques[T comparable, Slice ~[]T](collection Slice) Slice
```

FindUniques returns a slice with all the elements that appear in the collection only once. The order of result values is determined by the order they occur in the collection. Play: [https://go.dev/play/p/NV5vMK\_2Z\_n](https://go.dev/play/p/NV5vMK_2Z_n)

### Example: FindUniques

```go
{
	list := []int{1, 2, 2, 3, 3, 3, 4, 5}

	result := FindUniques(list)

	fmt.Printf("%v", result)

}
```

Output:

```text
[1 4 5]
```

## FindUniquesBy

```go
func FindUniquesBy[T any, U comparable, Slice ~[]T](collection Slice, iteratee func(item T) U) Slice
```

FindUniquesBy returns a slice with all the elements that appear in the collection only once. The order of result values is determined by the order they occur in the slice. It accepts `iteratee` which is invoked for each element in the slice to generate the criterion by which uniqueness is computed. Play: [https://go.dev/play/p/2vmxCs4kW\_m](https://go.dev/play/p/2vmxCs4kW_m)

### Example: FindUniquesBy

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := []User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 25},
		{Name: "David", Age: 30},
		{Name: "Eve", Age: 35},
	}

	result := FindUniquesBy(users, func(user User) int {
		return user.Age
	})

	fmt.Printf("%d", len(result))

}
```

Output:

```text
1
```

## First

```go
func First[T any](collection []T) (T, bool)
```

First returns the first element of a collection and check for availability of the first element. Play: [https://go.dev/play/p/94lu5X6\_cbf](https://go.dev/play/p/94lu5X6_cbf)

### Example: First

```go
{
	list := []int{1, 2, 3, 4, 5}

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
func FirstOr[T any](collection []T, fallback T) T
```

FirstOr returns the first element of a collection or the fallback value if empty. Play: [https://go.dev/play/p/x9CxQyRFXeZ](https://go.dev/play/p/x9CxQyRFXeZ)

### Example: FirstOr

```go
{
	list := []int{1, 2, 3, 4, 5}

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
func FirstOrEmpty[T any](collection []T) T
```

FirstOrEmpty returns the first element of a collection or zero value if empty. Play: [https://go.dev/play/p/i200n9wgrDA](https://go.dev/play/p/i200n9wgrDA)

### Example: FirstOrEmpty

```go
{
	list := []int{1, 2, 3, 4, 5}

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
func FlatMap[T, R any](collection []T, transform func(item T, index int) []R) []R
```

FlatMap manipulates a slice and transforms and flattens it to a slice of another type. The transform function can either return a slice or a `nil`, and in the `nil` case no value is added to the final slice. Play: [https://go.dev/play/p/pFCF5WVB225](https://go.dev/play/p/pFCF5WVB225)

### Example: FlatMap

```go
{
	list := []int64{1, 2, 3, 4}

	result := FlatMap(list, func(nbr int64, index int) []string {
		return []string{
			strconv.FormatInt(nbr, 10),
			strconv.FormatInt(nbr, 2),
		}
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
[1 1 2 10 3 11 4 100]
```

## FlatMapErr

```go
func FlatMapErr[T, R any](collection []T, transform func(item T, index int) ([]R, error)) ([]R, error)
```

FlatMapErr manipulates a slice and transforms and flattens it to a slice of another type. The transform function can either return a slice or a `nil`, and in the `nil` case no value is added to the final slice. It returns the first error returned by the transform function.

### Example: FlatMapErr

```go
{
	list := []int64{1, 2, 3, 4}

	_, err := FlatMapErr(list, func(nbr int64, index int) ([]string, error) {
		if nbr == 3 {
			return nil, errors.New("number 3 is not allowed")
		}
		return []string{
			strconv.FormatInt(nbr, 10),
			strconv.FormatInt(nbr, 2),
		}, nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
number 3 is not allowed
```

## Flatten

```go
func Flatten[T any, Slice ~[]T](collection []Slice) Slice
```

Flatten returns a slice a single level deep. See also: Concat Play: [https://go.dev/play/p/rbp9ORaMpjw](https://go.dev/play/p/rbp9ORaMpjw)

### Example: Flatten

```go
{
	list := [][]int{{0, 1, 2}, {3, 4, 5}}

	result := Flatten(list)

	fmt.Printf("%v", result)

}
```

Output:

```text
[0 1 2 3 4 5]
```

## ForEach

```go
func ForEach[T any](collection []T, callback func(item T, index int))
```

ForEach iterates over elements of collection and invokes callback for each element. Play: [https://go.dev/play/p/oofyiUPRf8t](https://go.dev/play/p/oofyiUPRf8t)

### Example: ForEach

```go
{
	list := []int64{1, 2, 3, 4}

	ForEach(list, func(x int64, _ int) {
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

## ForEachErr

```go
func ForEachErr[T any](collection []T, callback func(item T, index int) error) error
```

ForEachErr iterates over elements of collection and invokes callback for each element. It returns the first error returned by the iteratee function.

### Example: ForEachErr

```go
{
	list := []int64{1, 2, -42, 4}

	err := ForEachErr(list, func(x int64, _ int) error {
		if x < 0 {
			return fmt.Errorf("%d is not allowed", x)
		}
		fmt.Println(x)
		return nil
	})

	fmt.Printf("%v\n", err)

}
```

Output:

```text
1
2
-42 is not allowed
```

## ForEachWhile

```go
func ForEachWhile[T any](collection []T, predicate func(item T, index int) bool)
```

ForEachWhile iterates over elements of collection and invokes predicate for each element collection return value decide to continue or break, like do while(). Play: [https://go.dev/play/p/QnLGt35tnow](https://go.dev/play/p/QnLGt35tnow)

### Example: ForEachWhile

```go
{
	list := []int64{1, 2, -math.MaxInt, 4}

	ForEachWhile(list, func(x int64, _ int) bool {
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

## FromAnySlice

```go
func FromAnySlice[T any](in []any) ([]T, bool)
```

FromAnySlice returns a slice with all elements mapped to a type. Returns false in case of type conversion failure. Play: [https://go.dev/play/p/P2sD0PMXw4F](https://go.dev/play/p/P2sD0PMXw4F)

## FromEntries

```go
func FromEntries[K comparable, V any](entries []Entry[K, V]) map[K]V
```

FromEntries transforms a slice of key/value pairs into a map. Play: [https://go.dev/play/p/oIr5KHFGCEN](https://go.dev/play/p/oIr5KHFGCEN)

### Example: FromEntries

```go
{
	result := FromEntries([]Entry[string, int]{
		{
			Key:   "foo",
			Value: 1,
		},
		{
			Key:   "bar",
			Value: 2,
		},
		{
			Key:   "baz",
			Value: 3,
		},
	})

	fmt.Printf("%v %v %v %v", len(result), result["foo"], result["bar"], result["baz"])

}
```

Output:

```text
3 1 2 3
```

## FromPairs

```go
func FromPairs[K comparable, V any](entries []Entry[K, V]) map[K]V
```

FromPairs transforms a slice of key/value pairs into a map. Alias of FromEntries(). Play: [https://go.dev/play/p/oIr5KHFGCEN](https://go.dev/play/p/oIr5KHFGCEN)

## FromPtr

```go
func FromPtr[T any](x *T) T
```

FromPtr returns the pointer value or empty. Play: [https://go.dev/play/p/mhD9CwO3X0m](https://go.dev/play/p/mhD9CwO3X0m)

## FromPtrOr

```go
func FromPtrOr[T any](x *T, fallback T) T
```

FromPtrOr returns the pointer value or the fallback value. Play: [https://go.dev/play/p/mhD9CwO3X0m](https://go.dev/play/p/mhD9CwO3X0m)

## FromSlicePtr

```go
func FromSlicePtr[T any](collection []*T) []T
```

FromSlicePtr returns a slice with the pointer values. Returns a zero value in case of a nil pointer element. Play: [https://go.dev/play/p/lbunFvzlUDX](https://go.dev/play/p/lbunFvzlUDX)

## FromSlicePtrOr

```go
func FromSlicePtrOr[T any](collection []*T, fallback T) []T
```

FromSlicePtrOr returns a slice with the pointer values or the fallback value. Play: [https://go.dev/play/p/lbunFvzlUDX](https://go.dev/play/p/lbunFvzlUDX)

## Generator

```go
func Generator[T any](bufferSize int, generator func(yield func(T))) <-chan T
```

Generator implements the generator design pattern. Play: [https://go.dev/play/p/lIbSY3QmiEg](https://go.dev/play/p/lIbSY3QmiEg)

Deprecated: use "iter" package instead (Go >= 1.23).

## GroupBy

```go
func GroupBy[T any, U comparable, Slice ~[]T](collection Slice, iteratee func(item T) U) map[U]Slice
```

GroupBy returns an object composed of keys generated from the results of running each element of collection through iteratee. Play: [https://go.dev/play/p/XnQBd\_v6brd](https://go.dev/play/p/XnQBd_v6brd)

### Example: GroupBy

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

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

## GroupByErr

```go
func GroupByErr[T any, U comparable, Slice ~[]T](collection Slice, iteratee func(item T) (U, error)) (map[U]Slice, error)
```

GroupByErr returns an object composed of keys generated from the results of running each element of collection through iteratee. It returns the first error returned by the iteratee function. Play: [https://go.dev/play/p/BzKPcY3AdX2](https://go.dev/play/p/BzKPcY3AdX2)

### Example: GroupByErr

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	_, err := GroupByErr(list, func(i int) (int, error) {
		if i == 3 {
			return 0, errors.New("number 3 is not allowed")
		}
		return i % 3, nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
number 3 is not allowed
```

## GroupByMap

```go
func GroupByMap[T any, K comparable, V any](collection []T, transform func(item T) (K, V)) map[K][]V
```

GroupByMap returns an object composed of keys generated from the results of running each element of collection through transform. Play: [https://go.dev/play/p/iMeruQ3\_W80](https://go.dev/play/p/iMeruQ3_W80)

### Example: GroupByMap

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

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

## GroupByMapErr

```go
func GroupByMapErr[T any, K comparable, V any](collection []T, transform func(item T) (K, V, error)) (map[K][]V, error)
```

GroupByMapErr returns an object composed of keys generated from the results of running each element of collection through transform. It returns the first error returned by the transform function.

### Example: GroupByMapErr

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	_, err := GroupByMapErr(list, func(i int) (int, int, error) {
		if i == 3 {
			return 0, 0, errors.New("number 3 is not allowed")
		}
		return i % 3, i * 2, nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
number 3 is not allowed
```

## HasKey

```go
func HasKey[K comparable, V any](in map[K]V, key K) bool
```

HasKey returns whether the given key exists. Play: [https://go.dev/play/p/aVwubIvECqS](https://go.dev/play/p/aVwubIvECqS)

## HasPrefix

```go
func HasPrefix[T comparable](collection, prefix []T) bool
```

HasPrefix returns true if the collection has the prefix. Play: [https://go.dev/play/p/SrljzVDpMQM](https://go.dev/play/p/SrljzVDpMQM)

## HasSuffix

```go
func HasSuffix[T comparable](collection, suffix []T) bool
```

HasSuffix returns true if the collection has the suffix. Play: [https://go.dev/play/p/bJeLetQNAON](https://go.dev/play/p/bJeLetQNAON)

## If

```go
func If[T any](condition bool, result T) ifElse[T]
```

If is a single line if/else statement. Play: [https://go.dev/play/p/WSw3ApMxhyW](https://go.dev/play/p/WSw3ApMxhyW)

### Example: If

```go
{
	result1 := If(true, 1).
		ElseIf(false, 2).
		Else(3)

	result2 := If(false, 1).
		ElseIf(true, 2).
		Else(3)

	result3 := If(false, 1).
		ElseIf(false, 2).
		Else(3)

	result4 := IfF(true, func() int { return 1 }).
		ElseIfF(false, func() int { return 2 }).
		ElseF(func() int { return 3 })

	result5 := IfF(false, func() int { return 1 }).
		ElseIfF(true, func() int { return 2 }).
		ElseF(func() int { return 3 })

	result6 := IfF(false, func() int { return 1 }).
		ElseIfF(false, func() int { return 2 }).
		ElseF(func() int { return 3 })

	fmt.Printf("%v\n", result1)
	fmt.Printf("%v\n", result2)
	fmt.Printf("%v\n", result3)
	fmt.Printf("%v\n", result4)
	fmt.Printf("%v\n", result5)
	fmt.Printf("%v\n", result6)

}
```

Output:

```text
1
2
3
1
2
3
```

## IfF

```go
func IfF[T any](condition bool, resultF func() T) ifElse[T]
```

IfF is a single line if/else statement whose options are functions. Play: [https://go.dev/play/p/WSw3ApMxhyW](https://go.dev/play/p/WSw3ApMxhyW)

### Example: IfF

```go
{
	result1 := If(true, 1).
		ElseIf(false, 2).
		Else(3)

	result2 := If(false, 1).
		ElseIf(true, 2).
		Else(3)

	result3 := If(false, 1).
		ElseIf(false, 2).
		Else(3)

	result4 := IfF(true, func() int { return 1 }).
		ElseIfF(false, func() int { return 2 }).
		ElseF(func() int { return 3 })

	result5 := IfF(false, func() int { return 1 }).
		ElseIfF(true, func() int { return 2 }).
		ElseF(func() int { return 3 })

	result6 := IfF(false, func() int { return 1 }).
		ElseIfF(false, func() int { return 2 }).
		ElseF(func() int { return 3 })

	fmt.Printf("%v\n", result1)
	fmt.Printf("%v\n", result2)
	fmt.Printf("%v\n", result3)
	fmt.Printf("%v\n", result4)
	fmt.Printf("%v\n", result5)
	fmt.Printf("%v\n", result6)

}
```

Output:

```text
1
2
3
1
2
3
```

## IndexOf

```go
func IndexOf[T comparable](collection []T, element T) int
```

IndexOf returns the index at which the first occurrence of a value is found in a slice or -1 if the value cannot be found. Play: [https://go.dev/play/p/Eo7W0lvKTky](https://go.dev/play/p/Eo7W0lvKTky)

### Example: IndexOf

```go
{
	list := []string{"foo", "bar", "baz"}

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
func Interleave[T any, Slice ~[]T](collections ...Slice) Slice
```

Interleave round-robin alternating input slices and sequentially appending value at index into result. Play: [https://go.dev/play/p/KOVtGUt-tdI](https://go.dev/play/p/KOVtGUt-tdI)

### Example: Interleave

```go
{
	list1 := [][]int{{1, 4, 7}, {2, 5, 8}, {3, 6, 9}}
	list2 := [][]int{{1}, {2, 5, 8}, {3, 6}, {4, 7, 9, 10}}

	result1 := Interleave(list1...)
	result2 := Interleave(list2...)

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
func Intersect[T comparable, Slice ~[]T](lists ...Slice) Slice
```

Intersect returns the intersection between collections. Play: [https://go.dev/play/p/uuElL9X9e58](https://go.dev/play/p/uuElL9X9e58)

### Example: Intersect

```go
{
	result := Intersect([]int{0, 3, 5, 7}, []int{3, 5}, []int{0, 1, 2, 0, 3, 0})
	fmt.Printf("%v", result)

}
```

Output:

```text
[3]
```

## IntersectBy

```go
func IntersectBy[T any, K comparable, Slice ~[]T](transform func(T) K, lists ...Slice) Slice
```

IntersectBy returns the intersection between two collections using a custom key selector function. Play: [https://go.dev/play/p/uWF8y2-zmtf](https://go.dev/play/p/uWF8y2-zmtf)

### Example: IntersectBy

```go
{
	result := IntersectBy(strconv.Itoa, []int{0, 6, 0, 3}, []int{0, 1, 2, 3, 4, 5}, []int{0, 6})
	fmt.Printf("%v", result)

}
```

Output:

```text
[0]
```

## Invert

```go
func Invert[K, V comparable](in map[K]V) map[V]K
```

Invert creates a map composed of the inverted keys and values. If map contains duplicate values, subsequent values overwrite property assignments of previous values. Play: [https://go.dev/play/p/rFQ4rak6iA1](https://go.dev/play/p/rFQ4rak6iA1)

### Example: Invert

```go
{
	kv := map[string]int{"foo": 1, "bar": 2, "baz": 3}

	result := Invert(kv)

	fmt.Printf("%v %v %v %v", len(result), result[1], result[2], result[3])

}
```

Output:

```text
3 foo bar baz
```

## IsEmpty

```go
func IsEmpty[T comparable](v T) bool
```

IsEmpty returns true if argument is a zero value. Play: [https://go.dev/play/p/P2sD0PMXw4F](https://go.dev/play/p/P2sD0PMXw4F)

## IsNil

```go
func IsNil(x any) bool
```

IsNil checks if a value is nil or if it's a reference type with a nil underlying value. Play: [https://go.dev/play/p/P2sD0PMXw4F](https://go.dev/play/p/P2sD0PMXw4F)

## IsNotEmpty

```go
func IsNotEmpty[T comparable](v T) bool
```

IsNotEmpty returns true if argument is not a zero value. Play: [https://go.dev/play/p/P2sD0PMXw4F](https://go.dev/play/p/P2sD0PMXw4F)

## IsNotNil

```go
func IsNotNil(x any) bool
```

IsNotNil checks if a value is not nil or if it's not a reference type with a nil underlying value. Play: [https://go.dev/play/p/P2sD0PMXw4F](https://go.dev/play/p/P2sD0PMXw4F)

## IsSorted

```go
func IsSorted[T constraints.Ordered](collection []T) bool
```

IsSorted checks if a slice is sorted. Play: [https://go.dev/play/p/mc3qR-t4mcx](https://go.dev/play/p/mc3qR-t4mcx)

### Example: IsSorted

```go
{
	list := []int{0, 1, 2, 3, 4, 5, 6, 7, 8, 9}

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
func IsSortedBy[T any, K constraints.Ordered](collection []T, iteratee func(item T) K) bool
```

IsSortedBy checks if a slice is sorted by iteratee.

### Example: IsSortedBy

```go
{
	list := []string{"a", "bb", "ccc"}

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

## IsSortedByKey

```go
func IsSortedByKey[T any, K constraints.Ordered](collection []T, iteratee func(item T) K) bool
```

IsSortedByKey checks if a slice is sorted by iteratee.

Deprecated: Use lo.IsSortedBy instead.

## IsUniq

```go
func IsUniq[T comparable, Slice ~[]T](collection Slice) bool
```

IsUniq returns true if all elements in the slice are unique, false otherwise Returns true for nil and empty slices.

## IsUniqBy

```go
func IsUniqBy[T any, U comparable, Slice ~[]T](collection Slice, iteratee func(item T) U) bool
```

IsUniqBy returns true if all elements in the slice are unique based on a custom criterion. It accepts `iteratee` which is invoked for each element in the slice to generate the criterion by which uniqueness is computed. Returns true for nil and empty slices.

## KebabCase

```go
func KebabCase(str string) string
```

KebabCase converts string to kebab case. Play: [https://go.dev/play/p/ZBeMB4-pq45](https://go.dev/play/p/ZBeMB4-pq45)

## KebabCaseWithLanguage

```go
func KebabCaseWithLanguage(str string, tag language.Tag) string
```

KebabCaseWithLanguage converts string to kebab case using language-aware lowercasing. This matters for languages such as Turkish where "I" lowercases to "ı" (dotless i), not "i".

## KeyBy

```go
func KeyBy[K comparable, V any](collection []V, iteratee func(item V) K) map[K]V
```

KeyBy transforms a slice or a slice of structs to a map based on a pivot callback. Play: [https://go.dev/play/p/ccUiUL\_Lnel](https://go.dev/play/p/ccUiUL_Lnel)

### Example: KeyBy

```go
{
	list := []string{"a", "aa", "aaa"}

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

## KeyByErr

```go
func KeyByErr[K comparable, V any](collection []V, iteratee func(item V) (K, error)) (map[K]V, error)
```

KeyByErr transforms a slice or a slice of structs to a map based on a pivot callback to compute keys. Iteratee can return an error to stop iteration immediately. Play: [https://go.dev/play/p/ccUiUL\_Lnel](https://go.dev/play/p/ccUiUL_Lnel)

### Example: KeyByErr

```go
{
	list := []string{"a", "aa", "aaa"}

	_, err := KeyByErr(list, func(str string) (int, error) {
		if str == "aa" {
			return 0, errors.New("aa is not allowed")
		}
		return len(str), nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
aa is not allowed
```

## Keyify

```go
func Keyify[T comparable, Slice ~[]T](collection Slice) map[T]struct{}
```

Keyify returns a map with each unique element of the slice as a key. Play: [https://go.dev/play/p/\_d5lXdzfw32](https://go.dev/play/p/_d5lXdzfw32)

### Example: Keyify

```go
{
	list := []string{"a", "a", "b", "b", "d"}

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
func Keys[K comparable, V any](in ...map[K]V) []K
```

Keys creates a slice of the map keys. Play: [https://go.dev/play/p/Uu11fHASqrU](https://go.dev/play/p/Uu11fHASqrU)

### Example: Keys

```go
{
	kv := map[string]int{"foo": 1, "bar": 2}
	kv2 := map[string]int{"baz": 3}

	result := Keys(kv, kv2)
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
func Last[T any](collection []T) (T, bool)
```

Last returns the last element of a collection or error if empty. Play: [https://go.dev/play/p/ul45Z0y2EFO](https://go.dev/play/p/ul45Z0y2EFO)

### Example: Last

```go
{
	list := []int{1, 2, 3, 4, 5}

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
func LastIndexOf[T comparable](collection []T, element T) int
```

LastIndexOf returns the index at which the last occurrence of a value is found in a slice or -1 if the value cannot be found. Play: [https://go.dev/play/p/Eo7W0lvKTky](https://go.dev/play/p/Eo7W0lvKTky)

### Example: LastIndexOf

```go
{
	list := []string{"foo", "bar", "baz", "bar"}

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
func LastOr[T any](collection []T, fallback T) T
```

LastOr returns the last element of a collection or the fallback value if empty. Play: [https://go.dev/play/p/ul45Z0y2EFO](https://go.dev/play/p/ul45Z0y2EFO)

### Example: LastOr

```go
{
	list := []int{1, 2, 3, 4, 5}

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
func LastOrEmpty[T any](collection []T) T
```

LastOrEmpty returns the last element of a collection or zero value if empty. Play: [https://go.dev/play/p/ul45Z0y2EFO](https://go.dev/play/p/ul45Z0y2EFO)

### Example: LastOrEmpty

```go
{
	list := []int{1, 2, 3, 4, 5}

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
func Latest(times ...time.Time) time.Time
```

Latest searches the maximum time.Time of a collection. Returns zero value when the collection is empty. Play: [https://go.dev/play/p/dBfdf5s8s-Y](https://go.dev/play/p/dBfdf5s8s-Y)

### Example: Latest

```go
{
	now := time.Now()
	past := now.Add(-time.Hour)
	future := now.Add(time.Hour)

	result := Latest(future, now, past)

	fmt.Printf("%t", result.Equal(future))

}
```

Output:

```text
true
```

## LatestBy

```go
func LatestBy[T any](collection []T, iteratee func(item T) time.Time) T
```

LatestBy searches the maximum time.Time of a collection using the given iteratee function. Returns zero value when the collection is empty. Play: [https://go.dev/play/p/p1HA8XumaMU](https://go.dev/play/p/p1HA8XumaMU)

### Example: LatestBy

```go
{
	type Event struct {
		Name string
		Time time.Time
	}

	now := time.Now()
	events := []Event{
		{Name: "Event A", Time: now.Add(time.Hour)},
		{Name: "Event B", Time: now},
		{Name: "Event C", Time: now.Add(-time.Hour)},
	}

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

## LatestByErr

```go
func LatestByErr[T any](collection []T, iteratee func(item T) (time.Time, error)) (T, error)
```

LatestByErr searches the maximum time.Time of a collection using the given iteratee function. Returns zero value and nil error when the collection is empty. If the iteratee returns an error, iteration stops and the error is returned. Play: [https://go.dev/play/p/WpBUptwnxuG](https://go.dev/play/p/WpBUptwnxuG)

### Example: LatestByErr

```go
{
	type Event struct {
		Name string
		Time time.Time
		Err  error // Simulates error condition
	}

	now := time.Now()
	events := []Event{
		{Name: "Event A", Time: now.Add(time.Hour), Err: nil},
		{Name: "Event B", Time: now, Err: errors.New("event b error")},
		{Name: "Event C", Time: now.Add(-time.Hour), Err: nil},
	}

	_, err := LatestByErr(events, func(event Event) (time.Time, error) {
		if event.Err != nil {
			return time.Time{}, event.Err
		}
		return event.Time, nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
event b error
```

## Map

```go
func Map[T, R any](collection []T, transform func(item T, index int) R) []R
```

Map manipulates a slice and transforms it to a slice of another type. Play: [https://go.dev/play/p/OkPcYAhBo0D](https://go.dev/play/p/OkPcYAhBo0D)

### Example: Map

```go
{
	list := []int64{1, 2, 3, 4}

	result := Map(list, func(nbr int64, index int) string {
		return strconv.FormatInt(nbr*2, 10)
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
[2 4 6 8]
```

## MapEntries

```go
func MapEntries[K1 comparable, V1 any, K2 comparable, V2 any](in map[K1]V1, iteratee func(key K1, value V1) (K2, V2)) map[K2]V2
```

MapEntries manipulates map entries and transforms it to a map of another type. Play: [https://go.dev/play/p/VuvNQzxKimT](https://go.dev/play/p/VuvNQzxKimT)

### Example: MapEntries

```go
{
	kv := map[string]int{"foo": 1, "bar": 2}

	result := MapEntries(kv, func(k string, v int) (int, string) {
		return v, k
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
map[1:foo 2:bar]
```

## MapEntriesErr

```go
func MapEntriesErr[K1 comparable, V1 any, K2 comparable, V2 any](in map[K1]V1, iteratee func(key K1, value V1) (K2, V2, error)) (map[K2]V2, error)
```

MapEntriesErr manipulates map entries and transforms it to a map of another type. It returns the first error returned by the iteratee.

### Example: MapEntriesErr

```go
{
	kv := map[string]int{"foo": 1, "bar": 2}

	_, err := MapEntriesErr(kv, func(k string, v int) (int, string, error) {
		if k == "foo" {
			return 0, "", errors.New("entry foo is not allowed")
		}
		return v, k, nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
entry foo is not allowed
```

## MapErr

```go
func MapErr[T, R any](collection []T, transform func(item T, index int) (R, error)) ([]R, error)
```

MapErr manipulates a slice and transforms it to a slice of another type. It returns the first error returned by the transform function.

### Example: MapErr

```go
{
	list := []int64{1, 2, 3, 4}

	_, err := MapErr(list, func(nbr int64, index int) (string, error) {
		if nbr == 3 {
			return "", errors.New("number 3 is not allowed")
		}
		return strconv.FormatInt(nbr*2, 10), nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
number 3 is not allowed
```

## MapKeys

```go
func MapKeys[K comparable, V any, R comparable](in map[K]V, iteratee func(value V, key K) R) map[R]V
```

MapKeys manipulates map keys and transforms it to a map of another type. Play: [https://go.dev/play/p/9\_4WPIqOetJ](https://go.dev/play/p/9_4WPIqOetJ)

### Example: MapKeys

```go
{
	kv := map[int]int{1: 1, 2: 2, 3: 3, 4: 4}

	result := MapKeys(kv, func(_, k int) string {
		return strconv.FormatInt(int64(k), 10)
	})

	fmt.Printf("%v %v %v %v %v", len(result), result["1"], result["2"], result["3"], result["4"])

}
```

Output:

```text
4 1 2 3 4
```

## MapKeysErr

```go
func MapKeysErr[K comparable, V any, R comparable](in map[K]V, iteratee func(value V, key K) (R, error)) (map[R]V, error)
```

MapKeysErr manipulates map keys and transforms it to a map of another type. It returns the first error returned by the iteratee.

### Example: MapKeysErr

```go
{
	kv := map[int]int{1: 1, 2: 2, 3: 3, 4: 4}

	_, err := MapKeysErr(kv, func(_, k int) (string, error) {
		if k == 3 {
			return "", errors.New("key 3 is not allowed")
		}
		return strconv.FormatInt(int64(k), 10), nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
key 3 is not allowed
```

## MapToSlice

```go
func MapToSlice[K comparable, V, R any](in map[K]V, iteratee func(key K, value V) R) []R
```

MapToSlice transforms a map into a slice based on specified iteratee. Play: [https://go.dev/play/p/4f5hbHyMf5h](https://go.dev/play/p/4f5hbHyMf5h)

### Example: MapToSlice

```go
{
	kv := map[int]int64{1: 1, 2: 2, 3: 3, 4: 4}

	result := MapToSlice(kv, func(k int, v int64) string {
		return fmt.Sprintf("%d_%d", k, v)
	})

	sort.Strings(result)
	fmt.Printf("%v", result)

}
```

Output:

```text
[1_1 2_2 3_3 4_4]
```

## MapToSliceErr

```go
func MapToSliceErr[K comparable, V, R any](in map[K]V, iteratee func(key K, value V) (R, error)) ([]R, error)
```

MapToSliceErr transforms a map into a slice based on specified iteratee. It returns the first error returned by the iteratee.

### Example: MapToSliceErr

```go
{
	kv := map[int]int64{1: 1, 2: 2, 3: 3, 4: 4}

	_, err := MapToSliceErr(kv, func(k int, v int64) (string, error) {
		if k == 3 {
			return "", errors.New("key 3 is not allowed")
		}
		return fmt.Sprintf("%d_%d", k, v), nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
key 3 is not allowed
```

## MapValues

```go
func MapValues[K comparable, V, R any](in map[K]V, iteratee func(value V, key K) R) map[K]R
```

MapValues manipulates map values and transforms it to a map of another type. Play: [https://go.dev/play/p/T\_8xAfvcf0W](https://go.dev/play/p/T_8xAfvcf0W)

### Example: MapValues

```go
{
	kv := map[int]int{1: 1, 2: 2, 3: 3, 4: 4}

	result := MapValues(kv, func(v, _ int) string {
		return strconv.FormatInt(int64(v), 10)
	})

	fmt.Printf("%v %q %q %q %q", len(result), result[1], result[2], result[3], result[4])

}
```

Output:

```text
4 "1" "2" "3" "4"
```

## MapValuesErr

```go
func MapValuesErr[K comparable, V, R any](in map[K]V, iteratee func(value V, key K) (R, error)) (map[K]R, error)
```

MapValuesErr manipulates map values and transforms it to a map of another type. It returns the first error returned by the iteratee.

### Example: MapValuesErr

```go
{
	kv := map[int]int{1: 1, 2: 2, 3: 3, 4: 4}

	_, err := MapValuesErr(kv, func(v, _ int) (string, error) {
		if v == 3 {
			return "", errors.New("value 3 is not allowed")
		}
		return strconv.FormatInt(int64(v), 10), nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
value 3 is not allowed
```

## Max

```go
func Max[T constraints.Ordered](collection []T) T
```

Max searches the maximum value of a collection. Returns zero value when the collection is empty. Play: [https://go.dev/play/p/wYvG8gRRFw-](https://go.dev/play/p/wYvG8gRRFw-)

### Example: Max

```go
{
	list := []int{3, 1, 4, 1, 5, 9, 2, 6}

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
func MaxBy[T any](collection []T, greater func(a, b T) bool) T
```

MaxBy searches the maximum value of a collection using the given comparison function. If several values of the collection are equal to the greatest value, returns the first such value. Returns zero value when the collection is empty.

Note: the comparison function is inconsistent with most languages, since we use the opposite of the usual convention. See [https://github.com/samber/lo/issues/129](https://github.com/samber/lo/issues/129)

Play: [https://go.dev/play/p/PJCc-ThrwX1](https://go.dev/play/p/PJCc-ThrwX1)

### Example: MaxBy

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := []User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 35},
	}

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

## MaxByErr

```go
func MaxByErr[T any](collection []T, greater func(a, b T) (bool, error)) (T, error)
```

MaxByErr searches the maximum value of a collection using the given comparison function. If several values of the collection are equal to the greatest value, returns the first such value. Returns zero value and nil error when the collection is empty. If the comparison function returns an error, iteration stops and the error is returned.

Note: the comparison function is inconsistent with most languages, since we use the opposite of the usual convention. See [https://github.com/samber/lo/issues/129](https://github.com/samber/lo/issues/129)

Play: [https://go.dev/play/p/s-63-6\_9zqM](https://go.dev/play/p/s-63-6_9zqM)

### Example: MaxByErr

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := []User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 35},
	}

	_, err := MaxByErr(users, func(a, b User) (bool, error) {
		if b.Name == "Bob" {
			return false, errors.New("bob is not allowed")
		}
		return a.Age > b.Age, nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
bob is not allowed
```

## MaxIndex

```go
func MaxIndex[T constraints.Ordered](collection []T) (T, int)
```

MaxIndex searches the maximum value of a collection and the index of the maximum value. Returns (zero value, -1) when the collection is empty. Play: [https://go.dev/play/p/RFkB4Mzb1qt](https://go.dev/play/p/RFkB4Mzb1qt)

### Example: MaxIndex

```go
{
	list := []int{3, 1, 4, 1, 5, 9, 2, 6}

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
func MaxIndexBy[T any](collection []T, greater func(a, b T) bool) (T, int)
```

MaxIndexBy searches the maximum value of a collection using the given comparison function and the index of the maximum value. If several values of the collection are equal to the greatest value, returns the first such value. Returns (zero value, -1) when the collection is empty.

Note: the comparison function is inconsistent with most languages, since we use the opposite of the usual convention. See [https://github.com/samber/lo/issues/129](https://github.com/samber/lo/issues/129)

Play: [https://go.dev/play/p/5yd4W7pe2QJ](https://go.dev/play/p/5yd4W7pe2QJ)

### Example: MaxIndexBy

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := []User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 35},
	}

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

## MaxIndexByErr

```go
func MaxIndexByErr[T any](collection []T, greater func(a, b T) (bool, error)) (T, int, error)
```

MaxIndexByErr searches the maximum value of a collection using the given comparison function and the index of the maximum value. If several values of the collection are equal to the greatest value, returns the first such value. Returns (zero value, -1, nil) when the collection is empty. If the comparison function returns an error, iteration stops and the error is returned.

Note: the comparison function is inconsistent with most languages, since we use the opposite of the usual convention. See [https://github.com/samber/lo/issues/129](https://github.com/samber/lo/issues/129)

### Example: MaxIndexByErr

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := []User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 35},
	}

	_, _, err := MaxIndexByErr(users, func(a, b User) (bool, error) {
		if b.Name == "Bob" {
			return false, errors.New("bob is not allowed")
		}
		return a.Age > b.Age, nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
bob is not allowed
```

## Mean

```go
func Mean[T constraints.Float | constraints.Integer](collection []T) T
```

Mean calculates the mean of a collection of numbers. Play: [https://go.dev/play/p/tPURSuteUsP](https://go.dev/play/p/tPURSuteUsP)

### Example: Mean

```go
{
	list := []int{1, 2, 3, 4, 5}

	result := Mean(list)

	fmt.Printf("%v", result)

}
```

Output:

```text
3
```

## MeanBy

```go
func MeanBy[T any, R constraints.Float | constraints.Integer](collection []T, iteratee func(item T) R) R
```

MeanBy calculates the mean of a collection of numbers using the given return value from the iteration function. Play: [https://go.dev/play/p/j7TsVwBOZ7P](https://go.dev/play/p/j7TsVwBOZ7P)

### Example: MeanBy

```go
{
	list := []string{"foo", "bar"}

	result := MeanBy(list, func(item string) int {
		return len(item)
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
3
```

## MeanByErr

```go
func MeanByErr[T any, R constraints.Float | constraints.Integer](collection []T, iteratee func(item T) (R, error)) (R, error)
```

MeanByErr calculates the mean of a collection of numbers using the given return value from the iteration function. If the iteratee returns an error, iteration stops and the error is returned. If collection is empty 0 and nil error are returned.

### Example: MeanByErr

```go
{
	list := []string{"foo", "bar", "baz"}

	_, err := MeanByErr(list, func(item string) (int, error) {
		if item == "bar" {
			return 0, errors.New("bar is not allowed")
		}
		return len(item), nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
bar is not allowed
```

## Min

```go
func Min[T constraints.Ordered](collection []T) T
```

Min searches the minimum value of a collection. Returns zero value when the collection is empty. Play: [https://go.dev/play/p/fJFLwpY8eMN](https://go.dev/play/p/fJFLwpY8eMN)

### Example: Min

```go
{
	list := []int{3, 1, 4, 1, 5, 9, 2, 6}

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
func MinBy[T any](collection []T, less func(a, b T) bool) T
```

MinBy searches the minimum value of a collection using the given comparison function. If several values of the collection are equal to the smallest value, returns the first such value. Returns zero value when the collection is empty. Play: [https://go.dev/play/p/-B1PsrHVnfx](https://go.dev/play/p/-B1PsrHVnfx)

### Example: MinBy

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := []User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 35},
	}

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

## MinByErr

```go
func MinByErr[T any](collection []T, less func(a, b T) (bool, error)) (T, error)
```

MinByErr searches the minimum value of a collection using the given comparison function. If several values of the collection are equal to the smallest value, returns the first such value. Returns zero value and nil error when the collection is empty. If the comparison function returns an error, iteration stops and the error is returned. Play: [https://go.dev/play/p/nvDYGS8q895](https://go.dev/play/p/nvDYGS8q895)

### Example: MinByErr

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := []User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 35},
	}

	result, err := MinByErr(users, func(a, b User) (bool, error) {
		if a.Name == "Bob" {
			return false, errors.New("bob is not allowed")
		}
		return a.Age < b.Age, nil
	})

	fmt.Printf("%v %v", result.Name, err)

}
```

Output:

```text
bob is not allowed
```

## MinIndex

```go
func MinIndex[T constraints.Ordered](collection []T) (T, int)
```

MinIndex searches the minimum value of a collection and the index of the minimum value. Returns (zero value, -1) when the collection is empty. Play: [https://go.dev/play/p/RxAidik4p50](https://go.dev/play/p/RxAidik4p50)

### Example: MinIndex

```go
{
	list := []int{3, 1, 4, 1, 5, 9, 2, 6}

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
func MinIndexBy[T any](collection []T, less func(a, b T) bool) (T, int)
```

MinIndexBy searches the minimum value of a collection using the given comparison function and the index of the minimum value. If several values of the collection are equal to the smallest value, returns the first such value. Returns (zero value, -1) when the collection is empty. Play: [https://go.dev/play/p/zwwPRqWhnUY](https://go.dev/play/p/zwwPRqWhnUY)

### Example: MinIndexBy

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := []User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 35},
	}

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

## MinIndexByErr

```go
func MinIndexByErr[T any](collection []T, less func(a, b T) (bool, error)) (T, int, error)
```

MinIndexByErr searches the minimum value of a collection using the given comparison function and the index of the minimum value. If several values of the collection are equal to the smallest value, returns the first such value. Returns (zero value, -1) when the collection is empty. Comparison function can return an error to stop iteration immediately. Play: [https://go.dev/play/p/MUqi\_NvTKM1](https://go.dev/play/p/MUqi_NvTKM1)

### Example: MinIndexByErr

```go
{
	type User struct {
		Name string
		Age  int
	}

	users := []User{
		{Name: "Alice", Age: 25},
		{Name: "Bob", Age: 30},
		{Name: "Charlie", Age: 35},
	}

	result, _, err := MinIndexByErr(users, func(a, b User) (bool, error) {
		if a.Name == "Bob" {
			return false, errors.New("bob is not allowed")
		}
		return a.Age < b.Age, nil
	})

	fmt.Printf("%v %v", result.Name, err)

}
```

Output:

```text
bob is not allowed
```

## Mode

```go
func Mode[T constraints.Integer | constraints.Float](collection []T) []T
```

Mode returns the mode (most frequent value) of a collection. If multiple values have the same highest frequency, then multiple values are returned. If the collection is empty, then an empty slice is returned. Play: [https://go.dev/play/p/PbiviqnV5zX](https://go.dev/play/p/PbiviqnV5zX)

## Must

```go
func Must[T any](val T, err any, messageArgs ...any) T
```

Must is a helper that wraps a call to a function returning a value and an error and panics if err is error or false. Play: [https://go.dev/play/p/fOqtX5HudtN](https://go.dev/play/p/fOqtX5HudtN)

### Example: Must

```go
{
	defer func() {
		_ = recover()
	}()

	Must(42, nil)

	cb := func() (int, error) {
		return 42, nil
	}
	Must(cb())

	Must(42, errors.New("my error"))

	Must(42, errors.New("world"), "hello")
}
```

## Must0

```go
func Must0(err any, messageArgs ...any)
```

Must0 has the same behavior as Must, but callback returns no variable. Play: [https://go.dev/play/p/TMoWrRp3DyC](https://go.dev/play/p/TMoWrRp3DyC)

### Example: Must0

```go
{
	defer func() {
		_ = recover()
	}()

	Must0(nil)

	Must0(errors.New("my error"))

	Must0(errors.New("world"), "hello")
}
```

## Must1

```go
func Must1[T any](val T, err any, messageArgs ...any) T
```

Must1 is an alias to Must. Play: [https://go.dev/play/p/TMoWrRp3DyC](https://go.dev/play/p/TMoWrRp3DyC)

### Example: Must1

```go
{
	defer func() {
		_ = recover()
	}()

	Must1(42, nil)

	cb := func() (int, error) {
		return 42, nil
	}
	Must1(cb())

	Must1(42, errors.New("my error"))

	Must1(42, errors.New("world"), "hello")
}
```

## Must2

```go
func Must2[T1, T2 any](val1 T1, val2 T2, err any, messageArgs ...any) (T1, T2)
```

Must2 has the same behavior as Must, but callback returns 2 variables. Play: [https://go.dev/play/p/TMoWrRp3DyC](https://go.dev/play/p/TMoWrRp3DyC)

### Example: Must2

```go
{
	defer func() {
		_ = recover()
	}()

	Must2(42, "hello", nil)

	Must2(42, "hello", errors.New("my error"))

	Must2(42, "hello", errors.New("world"), "hello")
}
```

## Must3

```go
func Must3[T1, T2, T3 any](val1 T1, val2 T2, val3 T3, err any, messageArgs ...any) (T1, T2, T3)
```

Must3 has the same behavior as Must, but callback returns 3 variables. Play: [https://go.dev/play/p/TMoWrRp3DyC](https://go.dev/play/p/TMoWrRp3DyC)

### Example: Must3

```go
{
	defer func() {
		_ = recover()
	}()

	Must3(42, "hello", 4.2, nil)

	Must3(42, "hello", 4.2, errors.New("my error"))

	Must3(42, "hello", 4.2, errors.New("world"), "hello")
}
```

## Must4

```go
func Must4[T1, T2, T3, T4 any](val1 T1, val2 T2, val3 T3, val4 T4, err any, messageArgs ...any) (T1, T2, T3, T4)
```

Must4 has the same behavior as Must, but callback returns 4 variables. Play: [https://go.dev/play/p/TMoWrRp3DyC](https://go.dev/play/p/TMoWrRp3DyC)

### Example: Must4

```go
{
	defer func() {
		_ = recover()
	}()

	Must4(42, "hello", 4.2, true, nil)

	Must4(42, "hello", 4.2, true, errors.New("my error"))

	Must4(42, "hello", 4.2, true, errors.New("world"), "hello")
}
```

## Must5

```go
func Must5[T1, T2, T3, T4, T5 any](val1 T1, val2 T2, val3 T3, val4 T4, val5 T5, err any, messageArgs ...any) (T1, T2, T3, T4, T5)
```

Must5 has the same behavior as Must, but callback returns 5 variables. Play: [https://go.dev/play/p/TMoWrRp3DyC](https://go.dev/play/p/TMoWrRp3DyC)

### Example: Must5

```go
{
	defer func() {
		_ = recover()
	}()

	Must5(42, "hello", 4.2, true, foo{}, nil)

	Must5(42, "hello", 4.2, true, foo{}, errors.New("my error"))

	Must5(42, "hello", 4.2, true, foo{}, errors.New("world"), "hello")
}
```

## Must6

```go
func Must6[T1, T2, T3, T4, T5, T6 any](val1 T1, val2 T2, val3 T3, val4 T4, val5 T5, val6 T6, err any, messageArgs ...any) (T1, T2, T3, T4, T5, T6)
```

Must6 has the same behavior as Must, but callback returns 6 variables. Play: [https://go.dev/play/p/TMoWrRp3DyC](https://go.dev/play/p/TMoWrRp3DyC)

### Example: Must6

```go
{
	defer func() {
		_ = recover()
	}()

	Must5(42, "hello", 4.2, true, foo{}, "foobar", nil)

	Must5(42, "hello", 4.2, true, foo{}, "foobar", errors.New("my error"))

	Must5(42, "hello", 4.2, true, foo{}, "foobar", errors.New("world"), "hello")
}
```

## NewDebounce

```go
func NewDebounce(duration time.Duration, f ...func()) (func(), func())
```

NewDebounce creates a debounced instance that delays invoking functions given until after wait milliseconds have elapsed. Play: [https://go.dev/play/p/\_IPY7ROzbMk](https://go.dev/play/p/_IPY7ROzbMk)

### Example: NewDebounce

```go
{
	i := int32(0)
	calls := []int32{}
	mu := sync.Mutex{}

	debounce, cancel := NewDebounce(time.Millisecond, func() {
		mu.Lock()
		defer mu.Unlock()
		calls = append(calls, atomic.LoadInt32(&i))
	})

	debounce()
	atomic.AddInt32(&i, 1)

	time.Sleep(5 * time.Millisecond)

	debounce()
	atomic.AddInt32(&i, 1)
	debounce()
	atomic.AddInt32(&i, 1)
	debounce()
	atomic.AddInt32(&i, 1)

	time.Sleep(5 * time.Millisecond)

	cancel()

	mu.Lock()
	fmt.Printf("%v", calls)
	mu.Unlock()

}
```

Output:

```text
[1 4]
```

## NewDebounceBy

```go
func NewDebounceBy[T comparable](duration time.Duration, f ...func(key T, count int)) (func(key T), func(key T))
```

NewDebounceBy creates a debounced instance for each distinct key, that delays invoking functions given until after wait milliseconds have elapsed. Play: [https://go.dev/play/p/Izk7GEzZm2Q](https://go.dev/play/p/Izk7GEzZm2Q)

### Example: NewDebounceBy

```go
{
	calls := map[string][]int{}
	mu := sync.Mutex{}

	debounce, cancel := NewDebounceBy(time.Millisecond, func(userID string, count int) {
		mu.Lock()
		defer mu.Unlock()

		if _, ok := calls[userID]; !ok {
			calls[userID] = []int{}
		}

		calls[userID] = append(calls[userID], count)
	})

	debounce("samuel")
	debounce("john")

	time.Sleep(5 * time.Millisecond)

	debounce("john")
	debounce("john")
	debounce("samuel")
	debounce("john")

	time.Sleep(5 * time.Millisecond)

	cancel("samuel")
	cancel("john")

	mu.Lock()
	fmt.Printf("samuel: %v\n", calls["samuel"])
	fmt.Printf("john: %v\n", calls["john"])
	mu.Unlock()

}
```

Output:

```text
samuel: [1 1]
john: [1 3]
```

## NewThrottle

```go
func NewThrottle(interval time.Duration, f ...func()) (throttle, reset func())
```

NewThrottle creates a throttled instance that invokes given functions only once in every interval. This returns 2 functions, First one is throttled function and Second one is a function to reset interval. Play: [https://go.dev/play/p/qQn3fm8Z7jS](https://go.dev/play/p/qQn3fm8Z7jS)

### Example: NewThrottle

```go
{
	throttle, reset := NewThrottle(100*time.Millisecond, func() {
		fmt.Println("Called once in every 100ms")
	})

	for j := 0; j < 10; j++ {
		throttle()
		time.Sleep(30 * time.Millisecond)
	}

	reset()

}
```

Output:

```text
Called once in every 100ms
Called once in every 100ms
Called once in every 100ms
```

## NewThrottleBy

```go
func NewThrottleBy[T comparable](interval time.Duration, f ...func(key T)) (throttle func(key T), reset func())
```

NewThrottleBy creates a throttled instance that invokes given functions only once in every interval. This returns 2 functions, First one is throttled function and Second one is a function to reset interval. Play: [https://go.dev/play/p/0Wv6oX7dHdC](https://go.dev/play/p/0Wv6oX7dHdC)

### Example: NewThrottleBy

```go
{
	throttle, reset := NewThrottleBy(100*time.Millisecond, func(key string) {
		fmt.Println(key, "Called once in every 100ms")
	})

	for j := 0; j < 10; j++ {
		throttle("foo")
		throttle("bar")
		time.Sleep(30 * time.Millisecond)
	}

	reset()

}
```

Output:

```text
foo Called once in every 100ms
bar Called once in every 100ms
foo Called once in every 100ms
bar Called once in every 100ms
foo Called once in every 100ms
bar Called once in every 100ms
```

## NewThrottleByWithCount

```go
func NewThrottleByWithCount[T comparable](interval time.Duration, count int, f ...func(key T)) (throttle func(key T), reset func())
```

NewThrottleByWithCount is NewThrottleBy with count limit, throttled function will be invoked count times in every interval. Play: [https://go.dev/play/p/vQk3ECH7\_EW](https://go.dev/play/p/vQk3ECH7_EW)

### Example: NewThrottleByWithCount

```go
{
	throttle, reset := NewThrottleByWithCount(100*time.Millisecond, 2, func(key string) {
		fmt.Println(key, "Called once in every 100ms")
	})

	for j := 0; j < 10; j++ {
		throttle("foo")
		throttle("bar")
		time.Sleep(30 * time.Millisecond)
	}

	reset()

}
```

Output:

```text
foo Called once in every 100ms
bar Called once in every 100ms
foo Called once in every 100ms
bar Called once in every 100ms
foo Called once in every 100ms
bar Called once in every 100ms
foo Called once in every 100ms
bar Called once in every 100ms
foo Called once in every 100ms
bar Called once in every 100ms
foo Called once in every 100ms
bar Called once in every 100ms
```

## NewThrottleWithCount

```go
func NewThrottleWithCount(interval time.Duration, count int, f ...func()) (throttle, reset func())
```

NewThrottleWithCount is NewThrottle with count limit, throttled function will be invoked count times in every interval. Play: [https://go.dev/play/p/w5nc0MgWtjC](https://go.dev/play/p/w5nc0MgWtjC)

### Example: NewThrottleWithCount

```go
{
	throttle, reset := NewThrottleWithCount(100*time.Millisecond, 2, func() {
		fmt.Println("Called once in every 100ms")
	})

	for j := 0; j < 10; j++ {
		throttle()
		time.Sleep(30 * time.Millisecond)
	}

	reset()

}
```

Output:

```text
Called once in every 100ms
Called once in every 100ms
Called once in every 100ms
Called once in every 100ms
Called once in every 100ms
Called once in every 100ms
```

## NewTransaction

```go
func NewTransaction[T any]() *Transaction[T]
```

NewTransaction instantiate a new transaction. Play: [https://go.dev/play/p/7B2o52wEQbj](https://go.dev/play/p/7B2o52wEQbj)

## Nil

```go
func Nil[T any]() *T
```

Nil returns a nil pointer of type. Play: [https://go.dev/play/p/P2sD0PMXw4F](https://go.dev/play/p/P2sD0PMXw4F)

## None

```go
func None[T comparable](collection, subset []T) bool
```

None returns true if no element of a subset is contained in a collection or if the subset is empty. Play: [https://go.dev/play/p/fye7JsmxzPV](https://go.dev/play/p/fye7JsmxzPV)

## NoneBy

```go
func NoneBy[T any](collection []T, predicate func(item T) bool) bool
```

NoneBy returns true if the predicate returns true for none of the elements in the collection or if the collection is empty. Play: [https://go.dev/play/p/O64WZ32H58S](https://go.dev/play/p/O64WZ32H58S)

## Nth

```go
func Nth[T any, N constraints.Integer](collection []T, nth N) (T, error)
```

Nth returns the element at index `nth` of collection. If `nth` is negative, the nth element from the end is returned. An error is returned when nth is out of slice bounds. Play: [https://go.dev/play/p/mNFI9-kIZZ5](https://go.dev/play/p/mNFI9-kIZZ5)

### Example: Nth

```go
{
	list := []int{1, 2, 3, 4, 5}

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
func NthOr[T any, N constraints.Integer](collection []T, nth N, fallback T) T
```

NthOr returns the element at index `nth` of collection. If `nth` is negative, it returns the nth element from the end. If `nth` is out of slice bounds, it returns the fallback value instead of an error. Play: [https://go.dev/play/p/njKcNhBBVsF](https://go.dev/play/p/njKcNhBBVsF)

### Example: NthOr

```go
{
	list := []int{1, 2, 3, 4, 5}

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
func NthOrEmpty[T any, N constraints.Integer](collection []T, nth N) T
```

NthOrEmpty returns the element at index `nth` of collection. If `nth` is negative, it returns the nth element from the end. If `nth` is out of slice bounds, it returns the zero value (empty value) for that type. Play: [https://go.dev/play/p/sHoh88KWt6B](https://go.dev/play/p/sHoh88KWt6B)

### Example: NthOrEmpty

```go
{
	list := []int{1, 2, 3, 4, 5}

	result := NthOrEmpty(list, 2)

	fmt.Printf("%d", result)

}
```

Output:

```text
3
```

## OmitBy

```go
func OmitBy[K comparable, V any, Map ~map[K]V](in Map, predicate func(key K, value V) bool) Map
```

OmitBy returns same map type filtered by given predicate. Play: [https://go.dev/play/p/EtBsR43bdsd](https://go.dev/play/p/EtBsR43bdsd)

### Example: OmitBy

```go
{
	kv := map[string]int{"foo": 1, "bar": 2, "baz": 3}

	result := OmitBy(kv, func(key string, value int) bool {
		return value%2 == 1
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
map[bar:2]
```

## OmitByErr

```go
func OmitByErr[K comparable, V any, Map ~map[K]V](in Map, predicate func(key K, value V) (bool, error)) (Map, error)
```

OmitByErr returns same map type filtered by given predicate. It returns the first error returned by the predicate.

### Example: OmitByErr

```go
{
	kv := map[string]int{"foo": 1, "bar": 2, "baz": 3}

	_, err := OmitByErr(kv, func(key string, value int) (bool, error) {
		if key == "bar" {
			return false, errors.New("key bar is not allowed")
		}
		return value%2 == 1, nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
key bar is not allowed
```

## OmitByKeys

```go
func OmitByKeys[K comparable, V any, Map ~map[K]V](in Map, keys []K) Map
```

OmitByKeys returns same map type filtered by given keys. Play: [https://go.dev/play/p/t1QjCrs-ysk](https://go.dev/play/p/t1QjCrs-ysk)

### Example: OmitByKeys

```go
{
	kv := map[string]int{"foo": 1, "bar": 2, "baz": 3}

	result := OmitByKeys(kv, []string{"foo", "baz"})

	fmt.Printf("%v", result)

}
```

Output:

```text
map[bar:2]
```

## OmitByValues

```go
func OmitByValues[K, V comparable, Map ~map[K]V](in Map, values []V) Map
```

OmitByValues returns same map type filtered by given values. Play: [https://go.dev/play/p/9UYZi-hrs8j](https://go.dev/play/p/9UYZi-hrs8j)

### Example: OmitByValues

```go
{
	kv := map[string]int{"foo": 1, "bar": 2, "baz": 3}

	result := OmitByValues(kv, []int{1, 3})

	fmt.Printf("%v", result)

}
```

Output:

```text
map[bar:2]
```

## Partial

```go
func Partial[T1, T2, R any](f func(a T1, b T2) R, arg1 T1) func(T2) R
```

Partial returns new function that, when called, has its first argument set to the provided value. Play: [https://go.dev/play/p/Sy1gAQiQZ3v](https://go.dev/play/p/Sy1gAQiQZ3v)

## Partial1

```go
func Partial1[T1, T2, R any](f func(T1, T2) R, arg1 T1) func(T2) R
```

Partial1 returns new function that, when called, has its first argument set to the provided value. Play: [https://go.dev/play/p/D-ASTXCLBzw](https://go.dev/play/p/D-ASTXCLBzw)

## Partial2

```go
func Partial2[T1, T2, T3, R any](f func(T1, T2, T3) R, arg1 T1) func(T2, T3) R
```

Partial2 returns new function that, when called, has its first argument set to the provided value. Play: [https://go.dev/play/p/-xiPjy4JChJ](https://go.dev/play/p/-xiPjy4JChJ)

## Partial3

```go
func Partial3[T1, T2, T3, T4, R any](f func(T1, T2, T3, T4) R, arg1 T1) func(T2, T3, T4) R
```

Partial3 returns new function that, when called, has its first argument set to the provided value. Play: [https://go.dev/play/p/zWtSutpI26m](https://go.dev/play/p/zWtSutpI26m)

## Partial4

```go
func Partial4[T1, T2, T3, T4, T5, R any](f func(T1, T2, T3, T4, T5) R, arg1 T1) func(T2, T3, T4, T5) R
```

Partial4 returns new function that, when called, has its first argument set to the provided value. Play: [https://go.dev/play/p/kBrnnMTcJm0](https://go.dev/play/p/kBrnnMTcJm0)

## Partial5

```go
func Partial5[T1, T2, T3, T4, T5, T6, R any](f func(T1, T2, T3, T4, T5, T6) R, arg1 T1) func(T2, T3, T4, T5, T6) R
```

Partial5 returns new function that, when called, has its first argument set to the provided value. Play: [https://go.dev/play/p/7Is7K2y\_VC3](https://go.dev/play/p/7Is7K2y_VC3)

## PartitionBy

```go
func PartitionBy[T any, K comparable, Slice ~[]T](collection Slice, iteratee func(item T) K) []Slice
```

PartitionBy returns a slice of elements split into groups. The order of grouped values is determined by the order they occur in collection. The grouping is generated from the results of running each element of collection through iteratee. Play: [https://go.dev/play/p/NfQ\_nGjkgXW](https://go.dev/play/p/NfQ_nGjkgXW)

### Example: PartitionBy

```go
{
	list := []int{-2, -1, 0, 1, 2, 3, 4}

	result := PartitionBy(list, func(x int) string {
		if x < 0 {
			return "negative"
		} else if x%2 == 0 {
			return "even"
		}
		return "odd"
	})

	for _, item := range result {
		fmt.Printf("%v\n", item)
	}

}
```

Output:

```text
[-2 -1]
[0 2 4]
[1 3]
```

## PartitionByErr

```go
func PartitionByErr[T any, K comparable, Slice ~[]T](collection Slice, iteratee func(item T) (K, error)) ([]Slice, error)
```

PartitionByErr partitions a slice into groups determined by a key computed from each element. The order of the partitions is determined by the order they occur in collection. The grouping is generated from the results of running each element of collection through iteratee. It returns the first error returned by the iteratee function.

### Example: PartitionByErr

```go
{
	list := []int{-2, -1, 0, 1, 2, 3, 4}

	_, err := PartitionByErr(list, func(x int) (string, error) {
		if x == 0 {
			return "", errors.New("zero is not allowed")
		}
		if x < 0 {
			return "negative", nil
		} else if x%2 == 0 {
			return "even", nil
		}
		return "odd", nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
zero is not allowed
```

## PascalCase

```go
func PascalCase(str string) string
```

PascalCase converts string to pascal case. Play: [https://go.dev/play/p/uxER7XpRHLB](https://go.dev/play/p/uxER7XpRHLB)

## PascalCaseWithLanguage

```go
func PascalCaseWithLanguage(str string, tag language.Tag) string
```

PascalCaseWithLanguage converts string to pascal case using language-aware title casing. This matters for languages such as Turkish where the uppercase of "i" is "İ", not "I".

## PickBy

```go
func PickBy[K comparable, V any, Map ~map[K]V](in Map, predicate func(key K, value V) bool) Map
```

PickBy returns same map type filtered by given predicate. Play: [https://go.dev/play/p/kdg8GR\_QMmf](https://go.dev/play/p/kdg8GR_QMmf)

### Example: PickBy

```go
{
	kv := map[string]int{"foo": 1, "bar": 2, "baz": 3}

	result := PickBy(kv, func(key string, value int) bool {
		return value%2 == 1
	})

	fmt.Printf("%v %v %v", len(result), result["foo"], result["baz"])

}
```

Output:

```text
2 1 3
```

## PickByErr

```go
func PickByErr[K comparable, V any, Map ~map[K]V](in Map, predicate func(key K, value V) (bool, error)) (Map, error)
```

PickByErr returns same map type filtered by given predicate. It returns the first error returned by the predicate.

### Example: PickByErr

```go
{
	kv := map[string]int{"foo": 1, "bar": 2, "baz": 3}

	_, err := PickByErr(kv, func(key string, value int) (bool, error) {
		if key == "bar" {
			return false, errors.New("key bar is not allowed")
		}
		return value%2 == 1, nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
key bar is not allowed
```

## PickByKeys

```go
func PickByKeys[K comparable, V any, Map ~map[K]V](in Map, keys []K) Map
```

PickByKeys returns same map type filtered by given keys. Play: [https://go.dev/play/p/R1imbuci9qU](https://go.dev/play/p/R1imbuci9qU)

### Example: PickByKeys

```go
{
	kv := map[string]int{"foo": 1, "bar": 2, "baz": 3}

	result := PickByKeys(kv, []string{"foo", "baz"})

	fmt.Printf("%v %v %v", len(result), result["foo"], result["baz"])

}
```

Output:

```text
2 1 3
```

## PickByValues

```go
func PickByValues[K, V comparable, Map ~map[K]V](in Map, values []V) Map
```

PickByValues returns same map type filtered by given values. Play: [https://go.dev/play/p/-\_PPkSbO1Kc](https://go.dev/play/p/-_PPkSbO1Kc)

### Example: PickByValues

```go
{
	kv := map[string]int{"foo": 1, "bar": 2, "baz": 3}

	result := PickByValues(kv, []int{1, 3})

	fmt.Printf("%v %v %v", len(result), result["foo"], result["baz"])

}
```

Output:

```text
2 1 3
```

## Product

```go
func Product[T constraints.Float | constraints.Integer | constraints.Complex](collection []T) T
```

Product gets the product of the values in a collection. If collection is empty 1 is returned. Play: [https://go.dev/play/p/2\_kjM\_smtAH](https://go.dev/play/p/2_kjM_smtAH)

### Example: Product

```go
{
	list := []int{1, 2, 3, 4, 5}

	result := Product(list)

	fmt.Printf("%v", result)

}
```

Output:

```text
120
```

## ProductBy

```go
func ProductBy[T any, R constraints.Float | constraints.Integer | constraints.Complex](collection []T, iteratee func(item T) R) R
```

ProductBy summarizes the values in a collection using the given return value from the iteration function. If collection is empty 1 is returned. Play: [https://go.dev/play/p/wadzrWr9Aer](https://go.dev/play/p/wadzrWr9Aer)

### Example: ProductBy

```go
{
	list := []string{"foo", "bar"}

	result := ProductBy(list, func(item string) int {
		return len(item)
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
9
```

## ProductByErr

```go
func ProductByErr[T any, R constraints.Float | constraints.Integer | constraints.Complex](collection []T, iteratee func(item T) (R, error)) (R, error)
```

ProductByErr summarizes the values in a collection using the given return value from the iteration function. If the iteratee returns an error, iteration stops and the error is returned. If collection is empty 1 and nil error are returned.

### Example: ProductByErr

```go
{
	list := []string{"foo", "bar", "baz"}

	_, err := ProductByErr(list, func(item string) (int, error) {
		if item == "bar" {
			return 0, errors.New("bar is not allowed")
		}
		return len(item), nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
bar is not allowed
```

## RandomString

```go
func RandomString(size int, charset []rune) string
```

RandomString return a random string. Play: [https://go.dev/play/p/rRseOQVVum4](https://go.dev/play/p/rRseOQVVum4)

## Range

```go
func Range(elementNum int) []int
```

Range creates a slice of numbers (positive and/or negative) with given length. Play: [https://go.dev/play/p/rho00R0WuHs](https://go.dev/play/p/rho00R0WuHs)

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

	fmt.Printf("%v\n", result1)
	fmt.Printf("%v\n", result2)
	fmt.Printf("%v\n", result3)
	fmt.Printf("%v\n", result4)
	fmt.Printf("%v\n", result5)
	fmt.Printf("%v\n", result6)
	fmt.Printf("%v\n", result7)
	fmt.Printf("%v\n", result8)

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
func RangeFrom[T constraints.Integer | constraints.Float](start T, elementNum int) []T
```

RangeFrom creates a slice of numbers from start with specified length. Play: [https://go.dev/play/p/0r6VimXAi9H](https://go.dev/play/p/0r6VimXAi9H)

## RangeWithSteps

```go
func RangeWithSteps[T constraints.Integer | constraints.Float](start, end, step T) []T
```

RangeWithSteps creates a slice of numbers (positive and/or negative) progressing from start up to, but not including end. step set to zero will return an empty slice. Play: [https://go.dev/play/p/0r6VimXAi9H](https://go.dev/play/p/0r6VimXAi9H)

## Reduce

```go
func Reduce[T, R any](collection []T, accumulator func(agg R, item T, index int) R, initial R) R
```

Reduce reduces collection to a value which is the accumulated result of running each element in collection through accumulator, where each successive invocation is supplied the return value of the previous. Play: [https://go.dev/play/p/CgHYNUpOd1I](https://go.dev/play/p/CgHYNUpOd1I)

### Example: Reduce

```go
{
	list := []int64{1, 2, 3, 4}

	result := Reduce(list, func(agg, item int64, index int) int64 {
		return agg + item
	}, 0)

	fmt.Printf("%v", result)

}
```

Output:

```text
10
```

## ReduceErr

```go
func ReduceErr[T, R any](collection []T, accumulator func(agg R, item T, index int) (R, error), initial R) (R, error)
```

ReduceErr reduces collection to a value which is the accumulated result of running each element in collection through accumulator, where each successive invocation is supplied the return value of the previous. It returns the first error returned by the accumulator function.

### Example: ReduceErr

```go
{
	list := []int64{1, 2, 3, 4}

	_, err := ReduceErr(list, func(agg, item int64, index int) (int64, error) {
		if item == 3 {
			return 0, errors.New("number 3 is not allowed")
		}
		return agg + item, nil
	}, 0)

	fmt.Printf("%v", err)

}
```

Output:

```text
number 3 is not allowed
```

## ReduceRight

```go
func ReduceRight[T, R any](collection []T, accumulator func(agg R, item T, index int) R, initial R) R
```

ReduceRight is like Reduce except that it iterates over elements of collection from right to left. Play: [https://go.dev/play/p/Fq3W70l7wXF](https://go.dev/play/p/Fq3W70l7wXF)

### Example: ReduceRight

```go
{
	list := [][]int{{0, 1}, {2, 3}, {4, 5}}

	result := ReduceRight(list, func(agg, item []int, index int) []int {
		return append(agg, item...)
	}, []int{})

	fmt.Printf("%v", result)

}
```

Output:

```text
[4 5 2 3 0 1]
```

## ReduceRightErr

```go
func ReduceRightErr[T, R any](collection []T, accumulator func(agg R, item T, index int) (R, error), initial R) (R, error)
```

ReduceRightErr is like ReduceRight except that the accumulator function can return an error. It returns the first error returned by the accumulator function.

### Example: ReduceRightErr

```go
{
	list := [][]int{{0, 1}, {2, 3}, {4, 5}}

	_, err := ReduceRightErr(list, func(agg, item []int, index int) ([]int, error) {
		if index == 0 {
			return nil, errors.New("index 0 is not allowed")
		}
		return append(agg, item...), nil
	}, []int{})

	fmt.Printf("%v", err)

}
```

Output:

```text
index 0 is not allowed
```

## Reject

```go
func Reject[T any, Slice ~[]T](collection Slice, predicate func(item T, index int) bool) Slice
```

Reject is the opposite of Filter, this method returns the elements of collection that predicate does not return true for. Play: [https://go.dev/play/p/7Pl-34c19Va](https://go.dev/play/p/7Pl-34c19Va)

### Example: Reject

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	result := Reject(list, func(x, _ int) bool {
		return x%2 == 0
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
[1 3 5]
```

## RejectErr

```go
func RejectErr[T any, Slice ~[]T](collection Slice, predicate func(item T, index int) (bool, error)) (Slice, error)
```

RejectErr is the opposite of FilterErr, this method returns the elements of collection that predicate does not return true for. If the predicate returns an error, iteration stops immediately and returns the error. Play: [https://go.dev/play/p/pFCF5WVB225](https://go.dev/play/p/pFCF5WVB225)

### Example: RejectErr

```go
{
	list := []int64{0, 1, 2, 3, 4, 5}

	result, err := RejectErr(list, func(x int64, index int) (bool, error) {
		if x == 3 {
			return false, errors.New("number 3 is not allowed")
		}
		return x%2 == 0, nil
	})
	fmt.Printf("%v, %v\n", result, err)

	result, err = RejectErr([]int64{0, 1, 2, 4, 6}, func(x int64, index int) (bool, error) {
		return x%2 == 0, nil
	})
	fmt.Printf("%v, %v\n", result, err)

}
```

Output:

```text
[], number 3 is not allowed
[1], <nil>
```

## RejectMap

```go
func RejectMap[T, R any](collection []T, callback func(item T, index int) (R, bool)) []R
```

RejectMap is the opposite of FilterMap, this method returns a slice obtained after both filtering and mapping using the given callback function. The callback function should return two values:

  - the result of the mapping operation and
  - whether the result element should be included or not.

Play: [https://go.dev/play/p/W9Ug9r0QFkL](https://go.dev/play/p/W9Ug9r0QFkL)

## Repeat

```go
func Repeat[T Clonable[T]](count int, initial T) []T
```

Repeat builds a slice with N copies of initial value. Play: [https://go.dev/play/p/g3uHXbmc3b6](https://go.dev/play/p/g3uHXbmc3b6)

### Example: Repeat

```go
{
	result := Repeat(2, foo{"a"})

	fmt.Printf("%v", result)

}
```

Output:

```text
[{a} {a}]
```

## RepeatBy

```go
func RepeatBy[T any](count int, callback func(index int) T) []T
```

RepeatBy builds a slice with values returned by N calls of callback. Play: [https://go.dev/play/p/ozZLCtX\_hNU](https://go.dev/play/p/ozZLCtX_hNU)

### Example: RepeatBy

```go
{
	result := RepeatBy(5, func(i int) string {
		return strconv.FormatInt(int64(math.Pow(float64(i), 2)), 10)
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
[0 1 4 9 16]
```

## RepeatByErr

```go
func RepeatByErr[T any](count int, callback func(index int) (T, error)) ([]T, error)
```

RepeatByErr builds a slice with values returned by N calls of callback. It returns the first error returned by the callback function.

### Example: RepeatByErr

```go
{
	result, err := RepeatByErr(5, func(i int) (string, error) {
		if i == 3 {
			return "", errors.New("index 3 is not allowed")
		}
		return fmt.Sprintf("item-%d", i), nil
	})

	fmt.Printf("%d %v", len(result), err)

}
```

Output:

```text
0 index 3 is not allowed
```

## Replace

```go
func Replace[T comparable, Slice ~[]T](collection Slice, old, nEw T, n int) Slice
```

Replace returns a copy of the slice with the first n non-overlapping instances of old replaced by new. Play: [https://go.dev/play/p/XfPzmf9gql6](https://go.dev/play/p/XfPzmf9gql6)

### Example: Replace

```go
{
	list := []int{0, 1, 0, 1, 2, 3, 0}

	result := Replace(list, 0, 42, 1)
	fmt.Printf("%v\n", result)

	result = Replace(list, -1, 42, 1)
	fmt.Printf("%v\n", result)

	result = Replace(list, 0, 42, 2)
	fmt.Printf("%v\n", result)

	result = Replace(list, 0, 42, -1)
	fmt.Printf("%v\n", result)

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
func ReplaceAll[T comparable, Slice ~[]T](collection Slice, old, nEw T) Slice
```

ReplaceAll returns a copy of the slice with all non-overlapping instances of old replaced by new. Play: [https://go.dev/play/p/a9xZFUHfYcV](https://go.dev/play/p/a9xZFUHfYcV)

## Reverse

```go
func Reverse[T any, Slice ~[]T](collection Slice) Slice
```

Reverse reverses a slice so that the first element becomes the last, the second element becomes the second to last, and so on. Play: [https://go.dev/play/p/iv2e9jslfBM](https://go.dev/play/p/iv2e9jslfBM)

Deprecated: use mutable.Reverse() instead.

### Example: Reverse

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	result := Reverse(list)

	fmt.Printf("%v", result)

}
```

Output:

```text
[5 4 3 2 1 0]
```

## RuneLength

```go
func RuneLength(str string) int
```

RuneLength is an alias to utf8.RuneCountInString which returns the number of runes in string. Play: [https://go.dev/play/p/BXT52mBk0zO](https://go.dev/play/p/BXT52mBk0zO)

### Example: RuneLength

```go
{
	result1, chars1 := RuneLength("hellô"), len("hellô")
	result2, chars2 := RuneLength("🤘"), len("🤘")

	fmt.Printf("%v %v\n", result1, chars1)
	fmt.Printf("%v %v\n", result2, chars2)

}
```

Output:

```text
5 6
1 4
```

## Sample

```go
func Sample[T any](collection []T) T
```

Sample returns a random item from collection. Play: [https://go.dev/play/p/vCcSJbh5s6l](https://go.dev/play/p/vCcSJbh5s6l)

## SampleBy

```go
func SampleBy[T any](collection []T, randomIntGenerator randomIntGenerator) T
```

SampleBy returns a random item from collection, using randomIntGenerator as the random index generator. Play: [https://go.dev/play/p/HDmKmMgq0XN](https://go.dev/play/p/HDmKmMgq0XN)

## Samples

```go
func Samples[T any, Slice ~[]T](collection Slice, count int) Slice
```

Samples returns N random unique items from collection. Play: [https://go.dev/play/p/QYRD8aufD0C](https://go.dev/play/p/QYRD8aufD0C)

## SamplesBy

```go
func SamplesBy[T any, Slice ~[]T](collection Slice, count int, randomIntGenerator randomIntGenerator) Slice
```

SamplesBy returns N random unique items from collection, using randomIntGenerator as the random index generator. Play: [https://go.dev/play/p/Dy9bGDhD\_Gw](https://go.dev/play/p/Dy9bGDhD_Gw)

## Shuffle

```go
func Shuffle[T any, Slice ~[]T](collection Slice) Slice
```

Shuffle returns a slice of shuffled values. Uses the Fisher-Yates shuffle algorithm. Play: [https://go.dev/play/p/ZTGG7OUCdnp](https://go.dev/play/p/ZTGG7OUCdnp)

Deprecated: use mutable.Shuffle() instead.

### Example: Shuffle

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	result := Shuffle(list)

	fmt.Printf("%v", result)
}
```

## Slice

```go
func Slice[T any, Slice ~[]T](collection Slice, start, end int) Slice
```

Slice returns a slice from `start` up to, but not including `end`. Like `slice[start:end]`, but does not panic on overflow. Play: [https://go.dev/play/p/8XWYhfMMA1h](https://go.dev/play/p/8XWYhfMMA1h)

### Example: Slice

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	result := Slice(list, 1, 4)
	fmt.Printf("%v\n", result)

	result = Slice(list, 4, 1)
	fmt.Printf("%v\n", result)

	result = Slice(list, 4, 5)
	fmt.Printf("%v\n", result)

}
```

Output:

```text
[1 2 3]
[]
[4]
```

## SliceToChannel

```go
func SliceToChannel[T any](bufferSize int, collection []T) <-chan T
```

SliceToChannel returns a read-only channel of collection elements. Play: [https://go.dev/play/p/lIbSY3QmiEg](https://go.dev/play/p/lIbSY3QmiEg)

## SliceToMap

```go
func SliceToMap[T any, K comparable, V any](collection []T, transform func(item T) (K, V)) map[K]V
```

SliceToMap returns a map containing key-value pairs provided by transform function applied to elements of the given slice. If any of two pairs have the same key the last one gets added to the map. The order of keys in returned map is not specified and is not guaranteed to be the same from the original slice. Alias of Associate(). Play: [https://go.dev/play/p/WHa2CfMO3Lr](https://go.dev/play/p/WHa2CfMO3Lr)

### Example: SliceToMap

```go
{
	list := []string{"a", "aa", "aaa"}

	result := SliceToMap(list, func(str string) (string, int) {
		return str, len(str)
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
map[a:1 aa:2 aaa:3]
```

## SliceToMapI

```go
func SliceToMapI[T any, K comparable, V any](collection []T, transform func(item T, index int) (K, V)) map[K]V
```

SliceToMapI returns a map containing key-value pairs provided by transform function applied to elements of the given slice. If any of two pairs have the same key the last one gets added to the map. The order of keys in returned map is not specified and is not guaranteed to be the same from the original slice. Alias of AssociateI(). Play: [https://go.dev/play/p/mMBm5GV3\_eq](https://go.dev/play/p/mMBm5GV3_eq)

## Sliding

```go
func Sliding[T any, Slice ~[]T](collection Slice, size, step int) []Slice
```

Sliding creates a slice of sliding windows of a given size with a given step. If step is equal to size, windows don't overlap (similar to Chunk). If step is less than size, windows overlap. Play: [https://go.dev/play/p/aIIU6gWxl2T](https://go.dev/play/p/aIIU6gWxl2T)

### Example: Sliding

```go
{
	list := []int{1, 2, 3, 4, 5, 6, 7, 8}

	result1 := Sliding(list, 3, 1)
	fmt.Printf("Overlapping: %v\n", result1)

	result2 := Sliding(list, 3, 3)
	fmt.Printf("Non-overlapping: %v\n", result2)

	result3 := Sliding(list, 2, 3)
	fmt.Printf("With step: %v\n", result3)

}
```

Output:

```text
Overlapping: [[1 2 3] [2 3 4] [3 4 5] [4 5 6] [5 6 7] [6 7 8]]
Non-overlapping: [[1 2 3] [4 5 6]]
With step: [[1 2] [4 5] [7 8]]
```

## SnakeCase

```go
func SnakeCase(str string) string
```

SnakeCase converts string to snake case. Play: [https://go.dev/play/p/ziB0V89IeVH](https://go.dev/play/p/ziB0V89IeVH)

## SnakeCaseWithLanguage

```go
func SnakeCaseWithLanguage(str string, tag language.Tag) string
```

SnakeCaseWithLanguage converts string to snake case using language-aware lowercasing. This matters for languages such as Turkish where "I" lowercases to "ı" (dotless i), not "i".

## Some

```go
func Some[T comparable](collection, subset []T) bool
```

Some returns true if at least 1 element of a subset is contained in a collection. If the subset is empty Some returns false. Play: [https://go.dev/play/p/Lj4ceFkeT9V](https://go.dev/play/p/Lj4ceFkeT9V)

## SomeBy

```go
func SomeBy[T any](collection []T, predicate func(item T) bool) bool
```

SomeBy returns true if the predicate returns true for any of the elements in the collection. If the collection is empty SomeBy returns false. Play: [https://go.dev/play/p/DXF-TORBudx](https://go.dev/play/p/DXF-TORBudx)

## Splice

```go
func Splice[T any, Slice ~[]T](collection Slice, i int, elements ...T) Slice
```

Splice inserts multiple elements at index i. A negative index counts back from the end of the slice. The helper is protected against overflow errors. Play: [https://go.dev/play/p/G5\_GhkeSUBA](https://go.dev/play/p/G5_GhkeSUBA)

## Subset

```go
func Subset[T any, Slice ~[]T](collection Slice, offset int, length uint) Slice
```

Subset returns a copy of a slice from `offset` up to `length` elements. Like `slice[start:start+length]`, but does not panic on overflow. Play: [https://go.dev/play/p/tOQu1GhFcog](https://go.dev/play/p/tOQu1GhFcog)

### Example: Subset

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	result := Subset(list, 2, 3)

	fmt.Printf("%v", result)

}
```

Output:

```text
[2 3 4]
```

## Substring

```go
func Substring[T ~string](str T, offset int, length uint) T
```

Substring extracts a substring from a string with Unicode character (rune) awareness. offset - starting position of the substring (can be positive, negative, or zero) length - number of characters to extract With positive offset, counting starts from the beginning of the string With negative offset, counting starts from the end of the string Play: [https://go.dev/play/p/emzCC9zBjHu](https://go.dev/play/p/emzCC9zBjHu)

### Example: Substring

```go
{
	result1 := Substring("hello", 2, 3)
	result2 := Substring("hello", -4, 3)
	result3 := Substring("hello", -2, math.MaxUint)
	result4 := Substring("🏠🐶🐱", 0, 2)
	result5 := Substring("你好，世界", 0, 3)

	fmt.Printf("%v\n", result1)
	fmt.Printf("%v\n", result2)
	fmt.Printf("%v\n", result3)
	fmt.Printf("%v\n", result4)
	fmt.Printf("%v\n", result5)

}
```

Output:

```text
llo
ell
lo
🏠🐶
你好，
```

## Sum

```go
func Sum[T constraints.Float | constraints.Integer | constraints.Complex](collection []T) T
```

Sum sums the values in a collection. If collection is empty 0 is returned. Play: [https://go.dev/play/p/upfeJVqs4Bt](https://go.dev/play/p/upfeJVqs4Bt)

### Example: Sum

```go
{
	list := []int{1, 2, 3, 4, 5}

	sum := Sum(list)

	fmt.Printf("%v", sum)

}
```

Output:

```text
15
```

## SumBy

```go
func SumBy[T any, R constraints.Float | constraints.Integer | constraints.Complex](collection []T, iteratee func(item T) R) R
```

SumBy summarizes the values in a collection using the given return value from the iteration function. If collection is empty 0 is returned. Play: [https://go.dev/play/p/Dz\_a\_7jN\_ca](https://go.dev/play/p/Dz_a_7jN_ca)

### Example: SumBy

```go
{
	list := []string{"foo", "bar"}

	result := SumBy(list, func(item string) int {
		return len(item)
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
6
```

## SumByErr

```go
func SumByErr[T any, R constraints.Float | constraints.Integer | constraints.Complex](collection []T, iteratee func(item T) (R, error)) (R, error)
```

SumByErr summarizes the values in a collection using the given return value from the iteration function. If the iteratee returns an error, iteration stops and the error is returned. If collection is empty 0 and nil error are returned.

### Example: SumByErr

```go
{
	list := []string{"foo", "bar", "baz"}

	_, err := SumByErr(list, func(item string) (int, error) {
		if item == "bar" {
			return 0, errors.New("bar is not allowed")
		}
		return len(item), nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
bar is not allowed
```

## Switch

```go
func Switch[T comparable, R any](predicate T) switchCase[T, R]
```

Switch is a pure functional switch/case/default statement. Play: [https://go.dev/play/p/TGbKUMAeRUd](https://go.dev/play/p/TGbKUMAeRUd)

### Example: Switch

```go
{
	result1 := Switch[int, string](1).
		Case(1, "1").
		Case(2, "2").
		Default("3")

	result2 := Switch[int, string](2).
		Case(1, "1").
		Case(2, "2").
		Default("3")

	result3 := Switch[int, string](42).
		Case(1, "1").
		Case(2, "2").
		Default("3")

	result4 := Switch[int, string](1).
		CaseF(1, func() string { return "1" }).
		CaseF(2, func() string { return "2" }).
		DefaultF(func() string { return "3" })

	result5 := Switch[int, string](2).
		CaseF(1, func() string { return "1" }).
		CaseF(2, func() string { return "2" }).
		DefaultF(func() string { return "3" })

	result6 := Switch[int, string](42).
		CaseF(1, func() string { return "1" }).
		CaseF(2, func() string { return "2" }).
		DefaultF(func() string { return "3" })

	fmt.Printf("%v\n", result1)
	fmt.Printf("%v\n", result2)
	fmt.Printf("%v\n", result3)
	fmt.Printf("%v\n", result4)
	fmt.Printf("%v\n", result5)
	fmt.Printf("%v\n", result6)

}
```

Output:

```text
1
2
3
1
2
3
```

## Synchronize

```go
func Synchronize(opt ...sync.Locker) *synchronize
```

Synchronize wraps the underlying callback in a mutex. It receives an optional mutex. Play: [https://go.dev/play/p/X3cqROSpQmu](https://go.dev/play/p/X3cqROSpQmu)

## T2

```go
func T2[A, B any](a A, b B) Tuple2[A, B]
```

T2 creates a tuple from a list of values. Play: [https://go.dev/play/p/IllL3ZO4BQm](https://go.dev/play/p/IllL3ZO4BQm)

### Example: T2

```go
{
	result := T2("hello", 2)
	fmt.Printf("%v %v", result.A, result.B)

}
```

Output:

```text
hello 2
```

## T3

```go
func T3[A, B, C any](a A, b B, c C) Tuple3[A, B, C]
```

T3 creates a tuple from a list of values. Play: [https://go.dev/play/p/IllL3ZO4BQm](https://go.dev/play/p/IllL3ZO4BQm)

### Example: T3

```go
{
	result := T3("hello", 2, true)
	fmt.Printf("%v %v %v", result.A, result.B, result.C)

}
```

Output:

```text
hello 2 true
```

## T4

```go
func T4[A, B, C, D any](a A, b B, c C, d D) Tuple4[A, B, C, D]
```

T4 creates a tuple from a list of values. Play: [https://go.dev/play/p/IllL3ZO4BQm](https://go.dev/play/p/IllL3ZO4BQm)

### Example: T4

```go
{
	result := T4("hello", 2, true, foo{bar: "bar"})
	fmt.Printf("%v %v %v %v", result.A, result.B, result.C, result.D)

}
```

Output:

```text
hello 2 true {bar}
```

## T5

```go
func T5[A, B, C, D, E any](a A, b B, c C, d D, e E) Tuple5[A, B, C, D, E]
```

T5 creates a tuple from a list of values. Play: [https://go.dev/play/p/IllL3ZO4BQm](https://go.dev/play/p/IllL3ZO4BQm)

### Example: T5

```go
{
	result := T5("hello", 2, true, foo{bar: "bar"}, 4.2)
	fmt.Printf("%v %v %v %v %v", result.A, result.B, result.C, result.D, result.E)

}
```

Output:

```text
hello 2 true {bar} 4.2
```

## T6

```go
func T6[A, B, C, D, E, F any](a A, b B, c C, d D, e E, f F) Tuple6[A, B, C, D, E, F]
```

T6 creates a tuple from a list of values. Play: [https://go.dev/play/p/IllL3ZO4BQm](https://go.dev/play/p/IllL3ZO4BQm)

### Example: T6

```go
{
	result := T6("hello", 2, true, foo{bar: "bar"}, 4.2, "plop")
	fmt.Printf("%v %v %v %v %v %v", result.A, result.B, result.C, result.D, result.E, result.F)

}
```

Output:

```text
hello 2 true {bar} 4.2 plop
```

## T7

```go
func T7[A, B, C, D, E, F, G any](a A, b B, c C, d D, e E, f F, g G) Tuple7[A, B, C, D, E, F, G]
```

T7 creates a tuple from a list of values. Play: [https://go.dev/play/p/IllL3ZO4BQm](https://go.dev/play/p/IllL3ZO4BQm)

### Example: T7

```go
{
	result := T7("hello", 2, true, foo{bar: "bar"}, 4.2, "plop", false)
	fmt.Printf("%v %v %v %v %v %v %v", result.A, result.B, result.C, result.D, result.E, result.F, result.G)

}
```

Output:

```text
hello 2 true {bar} 4.2 plop false
```

## T8

```go
func T8[A, B, C, D, E, F, G, H any](a A, b B, c C, d D, e E, f F, g G, h H) Tuple8[A, B, C, D, E, F, G, H]
```

T8 creates a tuple from a list of values. Play: [https://go.dev/play/p/IllL3ZO4BQm](https://go.dev/play/p/IllL3ZO4BQm)

### Example: T8

```go
{
	result := T8("hello", 2, true, foo{bar: "bar"}, 4.2, "plop", false, 42)
	fmt.Printf("%v %v %v %v %v %v %v %v", result.A, result.B, result.C, result.D, result.E, result.F, result.G, result.H)

}
```

Output:

```text
hello 2 true {bar} 4.2 plop false 42
```

## T9

```go
func T9[A, B, C, D, E, F, G, H, I any](a A, b B, c C, d D, e E, f F, g G, h H, i I) Tuple9[A, B, C, D, E, F, G, H, I]
```

T9 creates a tuple from a list of values. Play: [https://go.dev/play/p/IllL3ZO4BQm](https://go.dev/play/p/IllL3ZO4BQm)

### Example: T9

```go
{
	result := T9("hello", 2, true, foo{bar: "bar"}, 4.2, "plop", false, 42, "hello world")
	fmt.Printf("%v %v %v %v %v %v %v %v %v", result.A, result.B, result.C, result.D, result.E, result.F, result.G, result.H, result.I)

}
```

Output:

```text
hello 2 true {bar} 4.2 plop false 42 hello world
```

## Take

```go
func Take[T any, Slice ~[]T](collection Slice, n int) Slice
```

Take takes the first n elements from a slice.

### Example: Take

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	result := Take(list, 3)

	fmt.Printf("%v", result)

}
```

Output:

```text
[0 1 2]
```

## TakeFilter

```go
func TakeFilter[T any, Slice ~[]T](collection Slice, n int, predicate func(item T, index int) bool) Slice
```

TakeFilter filters elements and takes the first n elements that match the predicate. Equivalent to calling Take(Filter(...)), but more efficient as it stops after finding n matches. Play: [https://go.dev/play/p/l99lvN4gReF](https://go.dev/play/p/l99lvN4gReF)

### Example: TakeFilter

```go
{
	list := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}

	result := TakeFilter(
		list, 3, func(val, index int) bool {
			return val%2 == 0
		},
	)

	fmt.Printf("%v", result)

}
```

Output:

```text
[2 4 6]
```

## TakeWhile

```go
func TakeWhile[T any, Slice ~[]T](collection Slice, predicate func(item T) bool) Slice
```

TakeWhile takes elements from the beginning of a slice while the predicate returns true. Play: [https://go.dev/play/p/NJkLGvyRWm4](https://go.dev/play/p/NJkLGvyRWm4)

### Example: TakeWhile

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	result := TakeWhile(list, func(val int) bool {
		return val < 3
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
[0 1 2]
```

## Ternary

```go
func Ternary[T any](condition bool, ifOutput, elseOutput T) T
```

Ternary is a single line if/else statement. Take care to avoid dereferencing potentially nil pointers in your A/B expressions, because they are both evaluated. See TernaryF to avoid this problem. Play: [https://go.dev/play/p/t-D7WBL44h2](https://go.dev/play/p/t-D7WBL44h2)

### Example: Ternary

```go
{
	result := Ternary(true, "a", "b")

	fmt.Printf("%v", result)

}
```

Output:

```text
a
```

## TernaryF

```go
func TernaryF[T any](condition bool, ifFunc, elseFunc func() T) T
```

TernaryF is a single line if/else statement whose options are functions. Play: [https://go.dev/play/p/AO4VW20JoqM](https://go.dev/play/p/AO4VW20JoqM)

### Example: TernaryF

```go
{
	result := TernaryF(true, func() string { return "a" }, func() string { return "b" })

	fmt.Printf("%v", result)

}
```

Output:

```text
a
```

## Times

```go
func Times[T any](count int, iteratee func(index int) T) []T
```

Times invokes the iteratee n times, returning a slice of the results of each invocation. The iteratee is invoked with index as argument. Play: [https://go.dev/play/p/vgQj3Glr6lT](https://go.dev/play/p/vgQj3Glr6lT)

### Example: Times

```go
{
	result := Times(3, func(i int) string {
		return strconv.FormatInt(int64(i), 10)
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
[0 1 2]
```

## ToAnySlice

```go
func ToAnySlice[T any](collection []T) []any
```

ToAnySlice returns a slice with all elements mapped to `any` type. Play: [https://go.dev/play/p/P2sD0PMXw4F](https://go.dev/play/p/P2sD0PMXw4F)

## ToPairs

```go
func ToPairs[K comparable, V any](in map[K]V) []Entry[K, V]
```

ToPairs transforms a map into a slice of key/value pairs. Alias of Entries(). Play: [https://go.dev/play/p/3Dhgx46gawJ](https://go.dev/play/p/3Dhgx46gawJ)

## ToPtr

```go
func ToPtr[T any](x T) *T
```

ToPtr returns a pointer copy of value. Play: [https://go.dev/play/p/P2sD0PMXw4F](https://go.dev/play/p/P2sD0PMXw4F)

## ToSlicePtr

```go
func ToSlicePtr[T any](collection []T) []*T
```

ToSlicePtr returns a slice of pointers to each value. Play: [https://go.dev/play/p/P2sD0PMXw4F](https://go.dev/play/p/P2sD0PMXw4F)

## Trim

```go
func Trim[T comparable, Slice ~[]T](collection, cutset Slice) Slice
```

Trim removes all the leading and trailing cutset from the collection. Play: [https://go.dev/play/p/LZLfLj5C8Lg](https://go.dev/play/p/LZLfLj5C8Lg)

### Example: Trim

```go
{
	collection := []int{0, 1, 2, 0, 3, 0}

	result := Trim(collection, []int{0})
	fmt.Printf("Trim with cutset {0}: %v\n", result)

	words := []string{"  hello  ", "world", "  "}
	result2 := Trim(words, []string{" "})
	fmt.Printf("Trim with string cutset: %v\n", result2)

	result3 := Trim(collection, []int{5})
	fmt.Printf("Trim with cutset {5} (not present): %v\n", result3)

}
```

Output:

```text
Trim with cutset {0}: [1 2 0 3]
Trim with string cutset: [  hello   world   ]
Trim with cutset {5} (not present): [0 1 2 0 3 0]
```

## TrimLeft

```go
func TrimLeft[T comparable, Slice ~[]T](collection, cutset Slice) Slice
```

TrimLeft removes all the leading cutset from the collection. Play: [https://go.dev/play/p/fJK-AhROy9w](https://go.dev/play/p/fJK-AhROy9w)

### Example: TrimLeft

```go
{
	collection := []int{0, 1, 2, 0, 3, 0}

	result := TrimLeft(collection, []int{0})
	fmt.Printf("TrimLeft with cutset {0}: %v\n", result)

	words := []string{"  hello  ", "world", "  "}
	result2 := TrimLeft(words, []string{" "})
	fmt.Printf("TrimLeft with string cutset: %v\n", result2)

	result3 := TrimLeft(collection, []int{5})
	fmt.Printf("TrimLeft with cutset {5} (not present): %v\n", result3)

}
```

Output:

```text
TrimLeft with cutset {0}: [1 2 0 3 0]
TrimLeft with string cutset: [  hello   world   ]
TrimLeft with cutset {5} (not present): [0 1 2 0 3 0]
```

## TrimPrefix

```go
func TrimPrefix[T comparable, Slice ~[]T](collection, prefix Slice) Slice
```

TrimPrefix removes all the leading prefix from the collection. Play: [https://go.dev/play/p/8O2RoWYzi8J](https://go.dev/play/p/8O2RoWYzi8J)

### Example: TrimPrefix

```go
{
	collection := []int{1, 2, 1, 2, 3}

	result := TrimPrefix(collection, []int{1, 2})
	fmt.Printf("TrimPrefix with prefix {1,2}: %v\n", result)

	words := []string{"hello", "hello", "world"}
	result2 := TrimPrefix(words, []string{"hello"})
	fmt.Printf("TrimPrefix with string prefix: %v\n", result2)

	result3 := TrimPrefix(collection, []int{5, 6})
	fmt.Printf("TrimPrefix with prefix {5,6} (not present): %v\n", result3)

}
```

Output:

```text
TrimPrefix with prefix {1,2}: [3]
TrimPrefix with string prefix: [world]
TrimPrefix with prefix {5,6} (not present): [1 2 1 2 3]
```

## TrimRight

```go
func TrimRight[T comparable, Slice ~[]T](collection, cutset Slice) Slice
```

TrimRight removes all the trailing cutset from the collection. Play: [https://go.dev/play/p/9V\_N8sRyyiZ](https://go.dev/play/p/9V_N8sRyyiZ)

### Example: TrimRight

```go
{
	collection := []int{0, 1, 2, 0, 3, 0}

	result := TrimRight(collection, []int{0})
	fmt.Printf("TrimRight with cutset {0}: %v\n", result)

	words := []string{"  hello  ", "world", "  "}
	result2 := TrimRight(words, []string{" "})
	fmt.Printf("TrimRight with string cutset: %v\n", result2)

	result3 := TrimRight(collection, []int{5})
	fmt.Printf("TrimRight with cutset {5} (not present): %v\n", result3)

}
```

Output:

```text
TrimRight with cutset {0}: [0 1 2 0 3]
TrimRight with string cutset: [  hello   world   ]
TrimRight with cutset {5} (not present): [0 1 2 0 3 0]
```

## TrimSuffix

```go
func TrimSuffix[T comparable, Slice ~[]T](collection, suffix Slice) Slice
```

TrimSuffix removes all the trailing suffix from the collection. Play: [https://go.dev/play/p/IjEUrV0iofq](https://go.dev/play/p/IjEUrV0iofq)

### Example: TrimSuffix

```go
{
	collection := []int{1, 2, 1, 2, 3}

	result := TrimSuffix(collection, []int{1, 2})
	fmt.Printf("TrimSuffix with suffix {1,2}: %v\n", result)

	words := []string{"hello", "world", "test"}
	result2 := TrimSuffix(words, []string{"test"})
	fmt.Printf("TrimSuffix with string suffix: %v\n", result2)

	result3 := TrimSuffix(collection, []int{5, 6})
	fmt.Printf("TrimSuffix with suffix {5,6} (not present): %v\n", result3)

}
```

Output:

```text
TrimSuffix with suffix {1,2}: [1 2 1 2 3]
TrimSuffix with string suffix: [hello world]
TrimSuffix with suffix {5,6} (not present): [1 2 1 2 3]
```

## Try

```go
func Try(callback func() error) (ok bool)
```

Try calls the function and return false in case of error.

### Example: Try

```go
{
	ok1 := Try(func() error {
		return nil
	})
	ok2 := Try(func() error {
		return errors.New("my error")
	})
	ok3 := Try(func() error {
		panic("my error")
	})

	fmt.Printf("%v\n", ok1)
	fmt.Printf("%v\n", ok2)
	fmt.Printf("%v\n", ok3)

}
```

Output:

```text
true
false
false
```

## Try0

```go
func Try0(callback func()) bool
```

Try0 has the same behavior as Try, but callback returns no variable. Play: [https://go.dev/play/p/mTyyWUvn9u4](https://go.dev/play/p/mTyyWUvn9u4)

## Try1

```go
func Try1(callback func() error) bool
```

Try1 is an alias to Try. Play: [https://go.dev/play/p/mTyyWUvn9u4](https://go.dev/play/p/mTyyWUvn9u4)

### Example: Try1

```go
{
	ok1 := Try1(func() error {
		return nil
	})
	ok2 := Try1(func() error {
		return errors.New("my error")
	})
	ok3 := Try1(func() error {
		panic("my error")
	})

	fmt.Printf("%v\n", ok1)
	fmt.Printf("%v\n", ok2)
	fmt.Printf("%v\n", ok3)

}
```

Output:

```text
true
false
false
```

## Try2

```go
func Try2[T any](callback func() (T, error)) bool
```

Try2 has the same behavior as Try, but callback returns 2 variables. Play: [https://go.dev/play/p/mTyyWUvn9u4](https://go.dev/play/p/mTyyWUvn9u4)

### Example: Try2

```go
{
	ok1 := Try2(func() (int, error) {
		return 42, nil
	})
	ok2 := Try2(func() (int, error) {
		return 42, errors.New("my error")
	})
	ok3 := Try2(func() (int, error) {
		panic("my error")
	})

	fmt.Printf("%v\n", ok1)
	fmt.Printf("%v\n", ok2)
	fmt.Printf("%v\n", ok3)

}
```

Output:

```text
true
false
false
```

## Try3

```go
func Try3[T, R any](callback func() (T, R, error)) bool
```

Try3 has the same behavior as Try, but callback returns 3 variables. Play: [https://go.dev/play/p/mTyyWUvn9u4](https://go.dev/play/p/mTyyWUvn9u4)

### Example: Try3

```go
{
	ok1 := Try3(func() (int, string, error) {
		return 42, "foobar", nil
	})
	ok2 := Try3(func() (int, string, error) {
		return 42, "foobar", errors.New("my error")
	})
	ok3 := Try3(func() (int, string, error) {
		panic("my error")
	})

	fmt.Printf("%v\n", ok1)
	fmt.Printf("%v\n", ok2)
	fmt.Printf("%v\n", ok3)

}
```

Output:

```text
true
false
false
```

## Try4

```go
func Try4[T, R, S any](callback func() (T, R, S, error)) bool
```

Try4 has the same behavior as Try, but callback returns 4 variables. Play: [https://go.dev/play/p/mTyyWUvn9u4](https://go.dev/play/p/mTyyWUvn9u4)

### Example: Try4

```go
{
	ok1 := Try4(func() (int, string, float64, error) {
		return 42, "foobar", 4.2, nil
	})
	ok2 := Try4(func() (int, string, float64, error) {
		return 42, "foobar", 4.2, errors.New("my error")
	})
	ok3 := Try4(func() (int, string, float64, error) {
		panic("my error")
	})

	fmt.Printf("%v\n", ok1)
	fmt.Printf("%v\n", ok2)
	fmt.Printf("%v\n", ok3)

}
```

Output:

```text
true
false
false
```

## Try5

```go
func Try5[T, R, S, Q any](callback func() (T, R, S, Q, error)) bool
```

Try5 has the same behavior as Try, but callback returns 5 variables. Play: [https://go.dev/play/p/mTyyWUvn9u4](https://go.dev/play/p/mTyyWUvn9u4)

### Example: Try5

```go
{
	ok1 := Try5(func() (int, string, float64, bool, error) {
		return 42, "foobar", 4.2, true, nil
	})
	ok2 := Try5(func() (int, string, float64, bool, error) {
		return 42, "foobar", 4.2, true, errors.New("my error")
	})
	ok3 := Try5(func() (int, string, float64, bool, error) {
		panic("my error")
	})

	fmt.Printf("%v\n", ok1)
	fmt.Printf("%v\n", ok2)
	fmt.Printf("%v\n", ok3)

}
```

Output:

```text
true
false
false
```

## Try6

```go
func Try6[T, R, S, Q, U any](callback func() (T, R, S, Q, U, error)) bool
```

Try6 has the same behavior as Try, but callback returns 6 variables. Play: [https://go.dev/play/p/mTyyWUvn9u4](https://go.dev/play/p/mTyyWUvn9u4)

### Example: Try6

```go
{
	ok1 := Try6(func() (int, string, float64, bool, foo, error) {
		return 42, "foobar", 4.2, true, foo{}, nil
	})
	ok2 := Try6(func() (int, string, float64, bool, foo, error) {
		return 42, "foobar", 4.2, true, foo{}, errors.New("my error")
	})
	ok3 := Try6(func() (int, string, float64, bool, foo, error) {
		panic("my error")
	})

	fmt.Printf("%v\n", ok1)
	fmt.Printf("%v\n", ok2)
	fmt.Printf("%v\n", ok3)

}
```

Output:

```text
true
false
false
```

## TryCatch

```go
func TryCatch(callback func() error, catch func())
```

TryCatch has the same behavior as Try, but calls the catch function in case of error. Play: [https://go.dev/play/p/PnOON-EqBiU](https://go.dev/play/p/PnOON-EqBiU)

## TryCatchWithErrorValue

```go
func TryCatchWithErrorValue(callback func() error, catch func(any))
```

TryCatchWithErrorValue has the same behavior as TryWithErrorValue, but calls the catch function in case of error. Play: [https://go.dev/play/p/8Pc9gwX\_GZO](https://go.dev/play/p/8Pc9gwX_GZO)

### Example: TryCatchWithErrorValue

```go
{
	TryCatchWithErrorValue(
		func() error {
			panic("trigger an error")
		},
		func(err any) {
			fmt.Printf("catch: %s", err)
		},
	)

}
```

Output:

```text
catch: trigger an error
```

## TryOr

```go
func TryOr[A any](callback func() (A, error), fallbackA A) (A, bool)
```

TryOr has the same behavior as Must, but returns a default value in case of error. Play: [https://go.dev/play/p/B4F7Wg2Zh9X](https://go.dev/play/p/B4F7Wg2Zh9X)

### Example: TryOr

```go
{
	value1, ok1 := TryOr(func() (int, error) {
		return 42, nil
	}, 21)
	value2, ok2 := TryOr(func() (int, error) {
		return 42, errors.New("my error")
	}, 21)
	value3, ok3 := TryOr(func() (int, error) {
		panic("my error")
	}, 21)

	fmt.Printf("%v %v\n", value1, ok1)
	fmt.Printf("%v %v\n", value2, ok2)
	fmt.Printf("%v %v\n", value3, ok3)

}
```

Output:

```text
42 true
21 false
21 false
```

## TryOr1

```go
func TryOr1[A any](callback func() (A, error), fallbackA A) (A, bool)
```

TryOr1 has the same behavior as Must, but returns a default value in case of error. Play: [https://go.dev/play/p/B4F7Wg2Zh9X](https://go.dev/play/p/B4F7Wg2Zh9X)

### Example: TryOr1

```go
{
	value1, ok1 := TryOr1(func() (int, error) {
		return 42, nil
	}, 21)
	value2, ok2 := TryOr1(func() (int, error) {
		return 42, errors.New("my error")
	}, 21)
	value3, ok3 := TryOr1(func() (int, error) {
		panic("my error")
	}, 21)

	fmt.Printf("%v %v\n", value1, ok1)
	fmt.Printf("%v %v\n", value2, ok2)
	fmt.Printf("%v %v\n", value3, ok3)

}
```

Output:

```text
42 true
21 false
21 false
```

## TryOr2

```go
func TryOr2[A, B any](callback func() (A, B, error), fallbackA A, fallbackB B) (A, B, bool)
```

TryOr2 has the same behavior as Must, but returns a default value in case of error. Play: [https://go.dev/play/p/B4F7Wg2Zh9X](https://go.dev/play/p/B4F7Wg2Zh9X)

### Example: TryOr2

```go
{
	value1, value2, ok3 := TryOr2(func() (int, string, error) {
		panic("my error")
	}, 21, "hello")

	fmt.Printf("%v %v %v\n", value1, value2, ok3)

}
```

Output:

```text
21 hello false
```

## TryOr3

```go
func TryOr3[A, B, C any](callback func() (A, B, C, error), fallbackA A, fallbackB B, fallbackC C) (A, B, C, bool)
```

TryOr3 has the same behavior as Must, but returns a default value in case of error. Play: [https://go.dev/play/p/B4F7Wg2Zh9X](https://go.dev/play/p/B4F7Wg2Zh9X)

### Example: TryOr3

```go
{
	value1, value2, value3, ok3 := TryOr3(func() (int, string, bool, error) {
		panic("my error")
	}, 21, "hello", false)

	fmt.Printf("%v %v %v %v\n", value1, value2, value3, ok3)

}
```

Output:

```text
21 hello false false
```

## TryOr4

```go
func TryOr4[A, B, C, D any](callback func() (A, B, C, D, error), fallbackA A, fallbackB B, fallbackC C, fallbackD D) (A, B, C, D, bool)
```

TryOr4 has the same behavior as Must, but returns a default value in case of error. Play: [https://go.dev/play/p/B4F7Wg2Zh9X](https://go.dev/play/p/B4F7Wg2Zh9X)

### Example: TryOr4

```go
{
	value1, value2, value3, value4, ok3 := TryOr4(func() (int, string, bool, foo, error) {
		panic("my error")
	}, 21, "hello", false, foo{bar: "bar"})

	fmt.Printf("%v %v %v %v %v\n", value1, value2, value3, value4, ok3)

}
```

Output:

```text
21 hello false {bar} false
```

## TryOr5

```go
func TryOr5[A, B, C, D, E any](callback func() (A, B, C, D, E, error), fallbackA A, fallbackB B, fallbackC C, fallbackD D, fallbackE E) (A, B, C, D, E, bool)
```

TryOr5 has the same behavior as Must, but returns a default value in case of error. Play: [https://go.dev/play/p/B4F7Wg2Zh9X](https://go.dev/play/p/B4F7Wg2Zh9X)

### Example: TryOr5

```go
{
	value1, value2, value3, value4, value5, ok3 := TryOr5(func() (int, string, bool, foo, float64, error) {
		panic("my error")
	}, 21, "hello", false, foo{bar: "bar"}, 4.2)

	fmt.Printf("%v %v %v %v %v %v\n", value1, value2, value3, value4, value5, ok3)

}
```

Output:

```text
21 hello false {bar} 4.2 false
```

## TryOr6

```go
func TryOr6[A, B, C, D, E, F any](callback func() (A, B, C, D, E, F, error), fallbackA A, fallbackB B, fallbackC C, fallbackD D, fallbackE E, fallbackF F) (A, B, C, D, E, F, bool)
```

TryOr6 has the same behavior as Must, but returns a default value in case of error. Play: [https://go.dev/play/p/B4F7Wg2Zh9X](https://go.dev/play/p/B4F7Wg2Zh9X)

### Example: TryOr6

```go
{
	value1, value2, value3, value4, value5, value6, ok3 := TryOr6(func() (int, string, bool, foo, float64, string, error) {
		panic("my error")
	}, 21, "hello", false, foo{bar: "bar"}, 4.2, "world")

	fmt.Printf("%v %v %v %v %v %v %v\n", value1, value2, value3, value4, value5, value6, ok3)

}
```

Output:

```text
21 hello false {bar} 4.2 world false
```

## TryWithErrorValue

```go
func TryWithErrorValue(callback func() error) (errorValue any, ok bool)
```

TryWithErrorValue has the same behavior as Try, but also returns value passed to panic. Play: [https://go.dev/play/p/Kc7afQIT2Fs](https://go.dev/play/p/Kc7afQIT2Fs)

### Example: TryWithErrorValue

```go
{
	err1, ok1 := TryWithErrorValue(func() error {
		return nil
	})
	err2, ok2 := TryWithErrorValue(func() error {
		return errors.New("my error")
	})
	err3, ok3 := TryWithErrorValue(func() error {
		panic("my error")
	})

	fmt.Printf("%v %v\n", err1, ok1)
	fmt.Printf("%v %v\n", err2, ok2)
	fmt.Printf("%v %v\n", err3, ok3)

}
```

Output:

```text
<nil> true
my error false
my error false
```

## Union

```go
func Union[T comparable, Slice ~[]T](lists ...Slice) Slice
```

Union returns all distinct elements from given collections. result returns will not change the order of elements relatively. Play: [https://go.dev/play/p/-hsqZNTH0ej](https://go.dev/play/p/-hsqZNTH0ej)

## UnionBy

```go
func UnionBy[T any, V comparable, Slice ~[]T](iteratee func(item T) V, lists ...Slice) Slice
```

UnionBy is like Union except that it accepts an iteratee which is invoked for each element of each collection to generate the criterion by which uniqueness is computed. Result values are chosen from the first collection in which the value occurs.

## UnionByErr

```go
func UnionByErr[T any, V comparable, Slice ~[]T](iteratee func(item T) (V, error), lists ...Slice) (Slice, error)
```

UnionByErr is like UnionBy except that it accepts an iteratee which can return an error. It returns the first error returned by the iteratee.

## Uniq

```go
func Uniq[T comparable, Slice ~[]T](collection Slice) Slice
```

Uniq returns a duplicate-free version of a slice, in which only the first occurrence of each element is kept. The order of result values is determined by the order they occur in the slice. Play: [https://go.dev/play/p/DTzbeXZ6iEN](https://go.dev/play/p/DTzbeXZ6iEN)

### Example: Uniq

```go
{
	list := []int{1, 2, 2, 1}

	result := Uniq(list)

	fmt.Printf("%v", result)

}
```

Output:

```text
[1 2]
```

## UniqBy

```go
func UniqBy[T any, U comparable, Slice ~[]T](collection Slice, iteratee func(item T) U) Slice
```

UniqBy returns a duplicate-free version of a slice, in which only the first occurrence of each element is kept. The order of result values is determined by the order they occur in the slice. It accepts `iteratee` which is invoked for each element in the slice to generate the criterion by which uniqueness is computed. Play: [https://go.dev/play/p/g42Z3QSb53u](https://go.dev/play/p/g42Z3QSb53u)

### Example: UniqBy

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	result := UniqBy(list, func(i int) int {
		return i % 3
	})

	fmt.Printf("%v", result)

}
```

Output:

```text
[0 1 2]
```

## UniqByErr

```go
func UniqByErr[T any, U comparable, Slice ~[]T](collection Slice, iteratee func(item T) (U, error)) (Slice, error)
```

UniqByErr returns a duplicate-free version of a slice, in which only the first occurrence of each element is kept. The order of result values is determined by the order they occur in the slice. It accepts `iteratee` which is invoked for each element in the slice to generate the criterion by which uniqueness is computed. It returns the first error returned by the iteratee function.

### Example: UniqByErr

```go
{
	list := []int{0, 1, 2, 3, 4, 5}

	_, err := UniqByErr(list, func(i int) (int, error) {
		if i == 3 {
			return 0, errors.New("number 3 is not allowed")
		}
		return i % 3, nil
	})

	fmt.Printf("%v", err)

}
```

Output:

```text
number 3 is not allowed
```

## UniqKeys

```go
func UniqKeys[K comparable, V any](in ...map[K]V) []K
```

UniqKeys creates a slice of unique keys in the map. Play: [https://go.dev/play/p/TPKAb6ILdHk](https://go.dev/play/p/TPKAb6ILdHk)

### Example: UniqKeys

```go
{
	kv := map[string]int{"foo": 1, "bar": 2}
	kv2 := map[string]int{"bar": 3}

	result := UniqKeys(kv, kv2)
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
func UniqMap[T any, R comparable](collection []T, transform func(item T, index int) R) []R
```

UniqMap manipulates a slice and transforms it to a slice of another type with unique values. Play: [https://go.dev/play/p/fygzLBhvUdB](https://go.dev/play/p/fygzLBhvUdB)

### Example: UniqMap

```go
{
	type User struct {
		Name string
		Age  int
	}
	users := []User{{Name: "Alex", Age: 10}, {Name: "Alex", Age: 12}, {Name: "Bob", Age: 11}, {Name: "Alice", Age: 20}}

	result := UniqMap(users, func(u User, index int) string {
		return u.Name
	})

	sort.Strings(result)

	fmt.Printf("%v", result)

}
```

Output:

```text
[Alex Alice Bob]
```

## UniqValues

```go
func UniqValues[K, V comparable](in ...map[K]V) []V
```

UniqValues creates a slice of unique values in the map. Play: [https://go.dev/play/p/nf6bXMh7rM3](https://go.dev/play/p/nf6bXMh7rM3)

### Example: UniqValues

```go
{
	kv := map[string]int{"foo": 1, "bar": 2}
	kv2 := map[string]int{"baz": 2}

	result := UniqValues(kv, kv2)

	sort.Ints(result)
	fmt.Printf("%v", result)

}
```

Output:

```text
[1 2]
```

## Unpack2

```go
func Unpack2[A, B any](tuple Tuple2[A, B]) (A, B)
```

Unpack2 returns values contained in a tuple. Play: [https://go.dev/play/p/xVP\_k0kJ96W](https://go.dev/play/p/xVP_k0kJ96W)

### Example: Unpack2

```go
{
	a, b := Unpack2(T2("hello", 2))
	fmt.Printf("%v %v", a, b)

}
```

Output:

```text
hello 2
```

## Unpack3

```go
func Unpack3[A, B, C any](tuple Tuple3[A, B, C]) (A, B, C)
```

Unpack3 returns values contained in a tuple. Play: [https://go.dev/play/p/xVP\_k0kJ96W](https://go.dev/play/p/xVP_k0kJ96W)

### Example: Unpack3

```go
{
	a, b, c := Unpack3(T3("hello", 2, true))
	fmt.Printf("%v %v %v", a, b, c)

}
```

Output:

```text
hello 2 true
```

## Unpack4

```go
func Unpack4[A, B, C, D any](tuple Tuple4[A, B, C, D]) (A, B, C, D)
```

Unpack4 returns values contained in a tuple. Play: [https://go.dev/play/p/xVP\_k0kJ96W](https://go.dev/play/p/xVP_k0kJ96W)

### Example: Unpack4

```go
{
	a, b, c, d := Unpack4(T4("hello", 2, true, foo{bar: "bar"}))
	fmt.Printf("%v %v %v %v", a, b, c, d)

}
```

Output:

```text
hello 2 true {bar}
```

## Unpack5

```go
func Unpack5[A, B, C, D, E any](tuple Tuple5[A, B, C, D, E]) (A, B, C, D, E)
```

Unpack5 returns values contained in a tuple. Play: [https://go.dev/play/p/xVP\_k0kJ96W](https://go.dev/play/p/xVP_k0kJ96W)

### Example: Unpack5

```go
{
	a, b, c, d, e := Unpack5(T5("hello", 2, true, foo{bar: "bar"}, 4.2))
	fmt.Printf("%v %v %v %v %v", a, b, c, d, e)

}
```

Output:

```text
hello 2 true {bar} 4.2
```

## Unpack6

```go
func Unpack6[A, B, C, D, E, F any](tuple Tuple6[A, B, C, D, E, F]) (A, B, C, D, E, F)
```

Unpack6 returns values contained in a tuple. Play: [https://go.dev/play/p/xVP\_k0kJ96W](https://go.dev/play/p/xVP_k0kJ96W)

### Example: Unpack6

```go
{
	a, b, c, d, e, f := Unpack6(T6("hello", 2, true, foo{bar: "bar"}, 4.2, "plop"))
	fmt.Printf("%v %v %v %v %v %v", a, b, c, d, e, f)

}
```

Output:

```text
hello 2 true {bar} 4.2 plop
```

## Unpack7

```go
func Unpack7[A, B, C, D, E, F, G any](tuple Tuple7[A, B, C, D, E, F, G]) (A, B, C, D, E, F, G)
```

Unpack7 returns values contained in a tuple. Play: [https://go.dev/play/p/xVP\_k0kJ96W](https://go.dev/play/p/xVP_k0kJ96W)

### Example: Unpack7

```go
{
	a, b, c, d, e, f, g := Unpack7(T7("hello", 2, true, foo{bar: "bar"}, 4.2, "plop", false))
	fmt.Printf("%v %v %v %v %v %v %v", a, b, c, d, e, f, g)

}
```

Output:

```text
hello 2 true {bar} 4.2 plop false
```

## Unpack8

```go
func Unpack8[A, B, C, D, E, F, G, H any](tuple Tuple8[A, B, C, D, E, F, G, H]) (A, B, C, D, E, F, G, H)
```

Unpack8 returns values contained in a tuple. Play: [https://go.dev/play/p/xVP\_k0kJ96W](https://go.dev/play/p/xVP_k0kJ96W)

### Example: Unpack8

```go
{
	a, b, c, d, e, f, g, h := Unpack8(T8("hello", 2, true, foo{bar: "bar"}, 4.2, "plop", false, 42))
	fmt.Printf("%v %v %v %v %v %v %v %v", a, b, c, d, e, f, g, h)

}
```

Output:

```text
hello 2 true {bar} 4.2 plop false 42
```

## Unpack9

```go
func Unpack9[A, B, C, D, E, F, G, H, I any](tuple Tuple9[A, B, C, D, E, F, G, H, I]) (A, B, C, D, E, F, G, H, I)
```

Unpack9 returns values contained in a tuple. Play: [https://go.dev/play/p/xVP\_k0kJ96W](https://go.dev/play/p/xVP_k0kJ96W)

### Example: Unpack9

```go
{
	a, b, c, d, e, f, g, h, i := Unpack9(T9("hello", 2, true, foo{bar: "bar"}, 4.2, "plop", false, 42, "hello world"))
	fmt.Printf("%v %v %v %v %v %v %v %v %v", a, b, c, d, e, f, g, h, i)

}
```

Output:

```text
hello 2 true {bar} 4.2 plop false 42 hello world
```

## Unzip2

```go
func Unzip2[A, B any](tuples []Tuple2[A, B]) ([]A, []B)
```

Unzip2 accepts a slice of grouped elements and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/K-vG9tyD3Kf](https://go.dev/play/p/K-vG9tyD3Kf)

### Example: Unzip2

```go
{
	a, b := Unzip2([]Tuple2[string, int]{T2("hello", 2)})
	fmt.Printf("%v %v", a, b)

}
```

Output:

```text
[hello] [2]
```

## Unzip3

```go
func Unzip3[A, B, C any](tuples []Tuple3[A, B, C]) ([]A, []B, []C)
```

Unzip3 accepts a slice of grouped elements and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/ciHugugvaAW](https://go.dev/play/p/ciHugugvaAW)

### Example: Unzip3

```go
{
	a, b, c := Unzip3([]Tuple3[string, int, bool]{T3("hello", 2, true)})
	fmt.Printf("%v %v %v", a, b, c)

}
```

Output:

```text
[hello] [2] [true]
```

## Unzip4

```go
func Unzip4[A, B, C, D any](tuples []Tuple4[A, B, C, D]) ([]A, []B, []C, []D)
```

Unzip4 accepts a slice of grouped elements and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/ciHugugvaAW](https://go.dev/play/p/ciHugugvaAW)

### Example: Unzip4

```go
{
	a, b, c, d := Unzip4([]Tuple4[string, int, bool, foo]{T4("hello", 2, true, foo{bar: "bar"})})
	fmt.Printf("%v %v %v %v", a, b, c, d)

}
```

Output:

```text
[hello] [2] [true] [{bar}]
```

## Unzip5

```go
func Unzip5[A, B, C, D, E any](tuples []Tuple5[A, B, C, D, E]) ([]A, []B, []C, []D, []E)
```

Unzip5 accepts a slice of grouped elements and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/ciHugugvaAW](https://go.dev/play/p/ciHugugvaAW)

### Example: Unzip5

```go
{
	a, b, c, d, e := Unzip5([]Tuple5[string, int, bool, foo, float64]{T5("hello", 2, true, foo{bar: "bar"}, 4.2)})
	fmt.Printf("%v %v %v %v %v", a, b, c, d, e)

}
```

Output:

```text
[hello] [2] [true] [{bar}] [4.2]
```

## Unzip6

```go
func Unzip6[A, B, C, D, E, F any](tuples []Tuple6[A, B, C, D, E, F]) ([]A, []B, []C, []D, []E, []F)
```

Unzip6 accepts a slice of grouped elements and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/ciHugugvaAW](https://go.dev/play/p/ciHugugvaAW)

### Example: Unzip6

```go
{
	a, b, c, d, e, f := Unzip6([]Tuple6[string, int, bool, foo, float64, string]{T6("hello", 2, true, foo{bar: "bar"}, 4.2, "plop")})
	fmt.Printf("%v %v %v %v %v %v", a, b, c, d, e, f)

}
```

Output:

```text
[hello] [2] [true] [{bar}] [4.2] [plop]
```

## Unzip7

```go
func Unzip7[A, B, C, D, E, F, G any](tuples []Tuple7[A, B, C, D, E, F, G]) ([]A, []B, []C, []D, []E, []F, []G)
```

Unzip7 accepts a slice of grouped elements and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/ciHugugvaAW](https://go.dev/play/p/ciHugugvaAW)

### Example: Unzip7

```go
{
	a, b, c, d, e, f, g := Unzip7([]Tuple7[string, int, bool, foo, float64, string, bool]{T7("hello", 2, true, foo{bar: "bar"}, 4.2, "plop", false)})
	fmt.Printf("%v %v %v %v %v %v %v", a, b, c, d, e, f, g)

}
```

Output:

```text
[hello] [2] [true] [{bar}] [4.2] [plop] [false]
```

## Unzip8

```go
func Unzip8[A, B, C, D, E, F, G, H any](tuples []Tuple8[A, B, C, D, E, F, G, H]) ([]A, []B, []C, []D, []E, []F, []G, []H)
```

Unzip8 accepts a slice of grouped elements and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/ciHugugvaAW](https://go.dev/play/p/ciHugugvaAW)

### Example: Unzip8

```go
{
	a, b, c, d, e, f, g, h := Unzip8([]Tuple8[string, int, bool, foo, float64, string, bool, int]{T8("hello", 2, true, foo{bar: "bar"}, 4.2, "plop", false, 42)})
	fmt.Printf("%v %v %v %v %v %v %v %v", a, b, c, d, e, f, g, h)

}
```

Output:

```text
[hello] [2] [true] [{bar}] [4.2] [plop] [false] [42]
```

## Unzip9

```go
func Unzip9[A, B, C, D, E, F, G, H, I any](tuples []Tuple9[A, B, C, D, E, F, G, H, I]) ([]A, []B, []C, []D, []E, []F, []G, []H, []I)
```

Unzip9 accepts a slice of grouped elements and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/ciHugugvaAW](https://go.dev/play/p/ciHugugvaAW)

### Example: Unzip9

```go
{
	a, b, c, d, e, f, g, h, i := Unzip9([]Tuple9[string, int, bool, foo, float64, string, bool, int, string]{T9("hello", 2, true, foo{bar: "bar"}, 4.2, "plop", false, 42, "hello world")})
	fmt.Printf("%v %v %v %v %v %v %v %v %v", a, b, c, d, e, f, g, h, i)

}
```

Output:

```text
[hello] [2] [true] [{bar}] [4.2] [plop] [false] [42] [hello world]
```

## UnzipBy2

```go
func UnzipBy2[In, A, B any](items []In, iteratee func(In) (a A, b B)) ([]A, []B)
```

UnzipBy2 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/tN8yqaRZz0r](https://go.dev/play/p/tN8yqaRZz0r)

## UnzipBy3

```go
func UnzipBy3[In, A, B, C any](items []In, iteratee func(In) (a A, b B, c C)) ([]A, []B, []C)
```

UnzipBy3 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/36ITO2DlQq1](https://go.dev/play/p/36ITO2DlQq1)

## UnzipBy4

```go
func UnzipBy4[In, A, B, C, D any](items []In, iteratee func(In) (a A, b B, c C, d D)) ([]A, []B, []C, []D)
```

UnzipBy4 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/zJ6qY1dD1rL](https://go.dev/play/p/zJ6qY1dD1rL)

## UnzipBy5

```go
func UnzipBy5[In, A, B, C, D, E any](items []In, iteratee func(In) (a A, b B, c C, d D, e E)) ([]A, []B, []C, []D, []E)
```

UnzipBy5 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/3f7jKkV9xZt](https://go.dev/play/p/3f7jKkV9xZt)

## UnzipBy6

```go
func UnzipBy6[In, A, B, C, D, E, F any](items []In, iteratee func(In) (a A, b B, c C, d D, e E, f F)) ([]A, []B, []C, []D, []E, []F)
```

UnzipBy6 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/8Y1b7tKu2pL](https://go.dev/play/p/8Y1b7tKu2pL)

## UnzipBy7

```go
func UnzipBy7[In, A, B, C, D, E, F, G any](items []In, iteratee func(In) (a A, b B, c C, d D, e E, f F, g G)) ([]A, []B, []C, []D, []E, []F, []G)
```

UnzipBy7 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/7j1kLmVn3pM](https://go.dev/play/p/7j1kLmVn3pM)

## UnzipBy8

```go
func UnzipBy8[In, A, B, C, D, E, F, G, H any](items []In, iteratee func(In) (a A, b B, c C, d D, e E, f F, g G, h H)) ([]A, []B, []C, []D, []E, []F, []G, []H)
```

UnzipBy8 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/1n2k3L4m5N6](https://go.dev/play/p/1n2k3L4m5N6)

## UnzipBy9

```go
func UnzipBy9[In, A, B, C, D, E, F, G, H, I any](items []In, iteratee func(In) (a A, b B, c C, d D, e E, f F, g G, h H, i I)) ([]A, []B, []C, []D, []E, []F, []G, []H, []I)
```

UnzipBy9 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. Play: [https://go.dev/play/p/7o8p9q0r1s2](https://go.dev/play/p/7o8p9q0r1s2)

## UnzipByErr2

```go
func UnzipByErr2[In, A, B any](items []In, iteratee func(In) (a A, b B, err error)) ([]A, []B, error)
```

UnzipByErr2 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. It returns the first error returned by the iteratee. Play: [https://go.dev/play/p/G2pyXQa1SUD](https://go.dev/play/p/G2pyXQa1SUD)

### Example: UnzipByErr2

```go
{
	a, b, err := UnzipByErr2([]string{"hello", "error", "world"}, func(str string) (string, int, error) {
		if str == "error" {
			return "", 0, errors.New("error string not allowed")
		}
		return str, len(str), nil
	})
	fmt.Printf("%v %v %v", len(a), len(b), err)

}
```

Output:

```text
0 0 error string not allowed
```

## UnzipByErr3

```go
func UnzipByErr3[In, A, B, C any](items []In, iteratee func(In) (a A, b B, c C, err error)) ([]A, []B, []C, error)
```

UnzipByErr3 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. It returns the first error returned by the iteratee.

### Example: UnzipByErr3

```go
{
	a, b, c, err := UnzipByErr3([]string{"hello", "error", "world"}, func(str string) (string, int, bool, error) {
		if str == "error" {
			return "", 0, false, errors.New("error string not allowed")
		}
		return str, len(str), len(str) > 4, nil
	})
	fmt.Printf("%v %v %v %v", len(a), len(b), len(c), err)

}
```

Output:

```text
0 0 0 error string not allowed
```

## UnzipByErr4

```go
func UnzipByErr4[In, A, B, C, D any](items []In, iteratee func(In) (a A, b B, c C, d D, err error)) ([]A, []B, []C, []D, error)
```

UnzipByErr4 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. It returns the first error returned by the iteratee.

### Example: UnzipByErr4

```go
{
	a, b, c, d, err := UnzipByErr4([]string{"hello", "error", "world"}, func(str string) (string, int, bool, float32, error) {
		if str == "error" {
			return "", 0, false, 0, errors.New("error string not allowed")
		}
		return str, len(str), len(str) > 4, float32(len(str)), nil
	})
	fmt.Printf("%v %v %v %v %v", len(a), len(b), len(c), len(d), err)

}
```

Output:

```text
0 0 0 0 error string not allowed
```

## UnzipByErr5

```go
func UnzipByErr5[In, A, B, C, D, E any](items []In, iteratee func(In) (a A, b B, c C, d D, e E, err error)) ([]A, []B, []C, []D, []E, error)
```

UnzipByErr5 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. It returns the first error returned by the iteratee.

### Example: UnzipByErr5

```go
{
	a, b, c, d, e, err := UnzipByErr5([]string{"hello", "error", "world"}, func(str string) (string, int, bool, float32, float64, error) {
		if str == "error" {
			return "", 0, false, 0, 0, errors.New("error string not allowed")
		}
		return str, len(str), len(str) > 4, float32(len(str)), float64(len(str)), nil
	})
	fmt.Printf("%v %v %v %v %v %v", len(a), len(b), len(c), len(d), len(e), err)

}
```

Output:

```text
0 0 0 0 0 error string not allowed
```

## UnzipByErr6

```go
func UnzipByErr6[In, A, B, C, D, E, F any](items []In, iteratee func(In) (a A, b B, c C, d D, e E, f F, err error)) ([]A, []B, []C, []D, []E, []F, error)
```

UnzipByErr6 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. It returns the first error returned by the iteratee.

### Example: UnzipByErr6

```go
{
	a, b, c, d, e, f, err := UnzipByErr6([]string{"hello", "error", "world"}, func(str string) (string, int, bool, float32, float64, int8, error) {
		if str == "error" {
			return "", 0, false, 0, 0, 0, errors.New("error string not allowed")
		}
		return str, len(str), len(str) > 4, float32(len(str)), float64(len(str)), int8(len(str)), nil
	})
	fmt.Printf("%v %v %v %v %v %v %v", len(a), len(b), len(c), len(d), len(e), len(f), err)

}
```

Output:

```text
0 0 0 0 0 0 error string not allowed
```

## UnzipByErr7

```go
func UnzipByErr7[In, A, B, C, D, E, F, G any](items []In, iteratee func(In) (a A, b B, c C, d D, e E, f F, g G, err error)) ([]A, []B, []C, []D, []E, []F, []G, error)
```

UnzipByErr7 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. It returns the first error returned by the iteratee.

### Example: UnzipByErr7

```go
{
	a, b, c, d, e, f, g, err := UnzipByErr7([]string{"hello", "error", "world"}, func(str string) (string, int, bool, float32, float64, int8, int16, error) {
		if str == "error" {
			return "", 0, false, 0, 0, 0, 0, errors.New("error string not allowed")
		}
		return str, len(str), len(str) > 4, float32(len(str)), float64(len(str)), int8(len(str)), int16(len(str)), nil
	})
	fmt.Printf("%v %v %v %v %v %v %v %v", len(a), len(b), len(c), len(d), len(e), len(f), len(g), err)

}
```

Output:

```text
0 0 0 0 0 0 0 error string not allowed
```

## UnzipByErr8

```go
func UnzipByErr8[In, A, B, C, D, E, F, G, H any](items []In, iteratee func(In) (a A, b B, c C, d D, e E, f F, g G, h H, err error)) ([]A, []B, []C, []D, []E, []F, []G, []H, error)
```

UnzipByErr8 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. It returns the first error returned by the iteratee.

### Example: UnzipByErr8

```go
{
	a, b, c, d, e, f, g, h, err := UnzipByErr8([]string{"hello", "error", "world"}, func(str string) (string, int, bool, float32, float64, int8, int16, int32, error) {
		if str == "error" {
			return "", 0, false, 0, 0, 0, 0, 0, errors.New("error string not allowed")
		}
		return str, len(str), len(str) > 4, float32(len(str)), float64(len(str)), int8(len(str)), int16(len(str)), int32(len(str)), nil
	})
	fmt.Printf("%v %v %v %v %v %v %v %v %v", len(a), len(b), len(c), len(d), len(e), len(f), len(g), len(h), err)

}
```

Output:

```text
0 0 0 0 0 0 0 0 error string not allowed
```

## UnzipByErr9

```go
func UnzipByErr9[In, A, B, C, D, E, F, G, H, I any](items []In, iteratee func(In) (a A, b B, c C, d D, e E, f F, g G, h H, i I, err error)) ([]A, []B, []C, []D, []E, []F, []G, []H, []I, error)
```

UnzipByErr9 iterates over a collection and creates a slice regrouping the elements to their pre-zip configuration. It returns the first error returned by the iteratee.

### Example: UnzipByErr9

```go
{
	a, b, c, d, e, f, g, h, i, err := UnzipByErr9([]string{"hello", "error", "world"}, func(str string) (string, int, bool, float32, float64, int8, int16, int32, int64, error) {
		if str == "error" {
			return "", 0, false, 0, 0, 0, 0, 0, 0, errors.New("error string not allowed")
		}
		return str, len(str), len(str) > 4, float32(len(str)), float64(len(str)), int8(len(str)), int16(len(str)), int32(len(str)), int64(len(str)), nil
	})
	fmt.Printf("%v %v %v %v %v %v %v %v %v %v", len(a), len(b), len(c), len(d), len(e), len(f), len(g), len(h), len(i), err)

}
```

Output:

```text
0 0 0 0 0 0 0 0 0 error string not allowed
```

## Validate

```go
func Validate(ok bool, format string, args ...any) error
```

Validate is a helper that creates an error when a condition is not met. Play: [https://go.dev/play/p/vPyh51XpCBt](https://go.dev/play/p/vPyh51XpCBt)

### Example: Validate

```go
{
	i := 42

	err1 := Validate(i < 0, "expected %d < 0", i)
	err2 := Validate(i > 0, "expected %d > 0", i)

	fmt.Printf("%v\n%v", err1, err2)

}
```

Output:

```text
expected 42 < 0
<nil>
```

## ValueOr

```go
func ValueOr[K comparable, V any](in map[K]V, key K, fallback V) V
```

ValueOr returns the value of the given key or the fallback value if the key is not present. Play: [https://go.dev/play/p/bAq9mHErB4V](https://go.dev/play/p/bAq9mHErB4V)

### Example: ValueOr

```go
{
	kv := map[string]int{"foo": 1, "bar": 2}

	result1 := ValueOr(kv, "foo", 42)
	result2 := ValueOr(kv, "baz", 42)

	fmt.Printf("%v %v", result1, result2)

}
```

Output:

```text
1 42
```

## Values

```go
func Values[K comparable, V any](in ...map[K]V) []V
```

Values creates a slice of the map values. Play: [https://go.dev/play/p/nnRTQkzQfF6](https://go.dev/play/p/nnRTQkzQfF6)

### Example: Values

```go
{
	kv := map[string]int{"foo": 1, "bar": 2}
	kv2 := map[string]int{"baz": 3}

	result := Values(kv, kv2)

	sort.Ints(result)
	fmt.Printf("%v", result)

}
```

Output:

```text
[1 2 3]
```

## WaitFor

```go
func WaitFor(condition func(i int) bool, timeout, heartbeatDelay time.Duration) (totalIterations int, elapsed time.Duration, conditionFound bool)
```

WaitFor runs periodically until a condition is validated. Play: [https://go.dev/play/p/t\_wTDmubbK3](https://go.dev/play/p/t_wTDmubbK3)

## WaitForWithContext

```go
func WaitForWithContext(ctx context.Context, condition func(ctx context.Context, currentIteration int) bool, timeout, heartbeatDelay time.Duration) (totalIterations int, elapsed time.Duration, conditionFound bool)
```

WaitForWithContext runs periodically until a condition is validated or context is canceled. Play: [https://go.dev/play/p/t\_wTDmubbK3](https://go.dev/play/p/t_wTDmubbK3)

## Window

```go
func Window[T any, Slice ~[]T](collection Slice, size int) []Slice
```

Window creates a slice of sliding windows of a given size. Each window overlaps with the previous one by size-1 elements. This is equivalent to Sliding(collection, size, 1).

### Example: Window

```go
{
	list := []int{1, 2, 3, 4, 5}

	result := Window(list, 3)

	for _, item := range result {
		fmt.Printf("%v\n", item)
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
func Without[T comparable, Slice ~[]T](collection Slice, exclude ...T) Slice
```

Without returns a slice excluding all given values. Play: [https://go.dev/play/p/PcAVtYJsEsS](https://go.dev/play/p/PcAVtYJsEsS)

## WithoutBy

```go
func WithoutBy[T any, K comparable, Slice ~[]T](collection Slice, iteratee func(item T) K, exclude ...K) Slice
```

WithoutBy filters a slice by excluding elements whose extracted keys match any in the exclude list. Returns a new slice containing only the elements whose keys are not in the exclude list. Play: [https://go.dev/play/p/VgWJOF01NbJ](https://go.dev/play/p/VgWJOF01NbJ)

### Example: WithoutBy

```go
{
	type User struct {
		ID   int
		Name string
	}

	users := []User{
		{ID: 1, Name: "Alice"},
		{ID: 2, Name: "Bob"},
		{ID: 3, Name: "Charlie"},
	}

	excludedIDs := []int{2, 3}

	extractID := func(user User) int {
		return user.ID
	}

	filteredUsers := WithoutBy(users, extractID, excludedIDs...)

	fmt.Printf("%v", filteredUsers)

}
```

Output:

```text
[{1 Alice}]
```

## WithoutByErr

```go
func WithoutByErr[T any, K comparable, Slice ~[]T](collection Slice, iteratee func(item T) (K, error), exclude ...K) (Slice, error)
```

WithoutByErr filters a slice by excluding elements whose extracted keys match any in the exclude list. It returns the first error returned by the iteratee.

### Example: WithoutByErr

```go
{
	type User struct {
		ID   int
		Name string
	}

	users := []User{
		{ID: 1, Name: "Alice"},
		{ID: 2, Name: "Bob"},
		{ID: 3, Name: "Charlie"},
	}

	excludedIDs := []int{2, 3}

	extractID := func(user User) (int, error) {
		if user.ID == 2 {
			return 0, errors.New("user 2 extraction failed")
		}
		return user.ID, nil
	}

	filteredUsers, err := WithoutByErr(users, extractID, excludedIDs...)

	fmt.Printf("%v %v", filteredUsers, err)

}
```

Output:

```text
[] user 2 extraction failed
```

## WithoutEmpty

```go
func WithoutEmpty[T comparable, Slice ~[]T](collection Slice) Slice
```

WithoutEmpty returns a slice excluding zero values.

Deprecated: Use lo.Compact instead. Play: [https://go.dev/play/p/iZvYJWuniJm](https://go.dev/play/p/iZvYJWuniJm)

## WithoutNth

```go
func WithoutNth[T any, Slice ~[]T](collection Slice, nths ...int) Slice
```

WithoutNth returns a slice excluding the nth value. Play: [https://go.dev/play/p/5g3F9R2H1xL](https://go.dev/play/p/5g3F9R2H1xL)

## Words

```go
func Words(str string) []string
```

Words splits string into a slice of its words. Play: [https://go.dev/play/p/-f3VIQqiaVw](https://go.dev/play/p/-f3VIQqiaVw)

## Zip2

```go
func Zip2[A, B any](a []A, b []B) []Tuple2[A, B]
```

Zip2 creates a slice of grouped elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/jujaA6GaJTp](https://go.dev/play/p/jujaA6GaJTp)

### Example: Zip2

```go
{
	result := Zip2([]string{"hello"}, []int{2})
	fmt.Printf("%v", result)

}
```

Output:

```text
[{hello 2}]
```

## Zip3

```go
func Zip3[A, B, C any](a []A, b []B, c []C) []Tuple3[A, B, C]
```

Zip3 creates a slice of grouped elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/jujaA6GaJTp](https://go.dev/play/p/jujaA6GaJTp)

### Example: Zip3

```go
{
	result := Zip3([]string{"hello"}, []int{2}, []bool{true})
	fmt.Printf("%v", result)

}
```

Output:

```text
[{hello 2 true}]
```

## Zip4

```go
func Zip4[A, B, C, D any](a []A, b []B, c []C, d []D) []Tuple4[A, B, C, D]
```

Zip4 creates a slice of grouped elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/jujaA6GaJTp](https://go.dev/play/p/jujaA6GaJTp)

### Example: Zip4

```go
{
	result := Zip4([]string{"hello"}, []int{2}, []bool{true}, []foo{{bar: "bar"}})
	fmt.Printf("%v", result)

}
```

Output:

```text
[{hello 2 true {bar}}]
```

## Zip5

```go
func Zip5[A, B, C, D, E any](a []A, b []B, c []C, d []D, e []E) []Tuple5[A, B, C, D, E]
```

Zip5 creates a slice of grouped elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/jujaA6GaJTp](https://go.dev/play/p/jujaA6GaJTp)

### Example: Zip5

```go
{
	result := Zip5([]string{"hello"}, []int{2}, []bool{true}, []foo{{bar: "bar"}}, []float64{4.2})
	fmt.Printf("%v", result)

}
```

Output:

```text
[{hello 2 true {bar} 4.2}]
```

## Zip6

```go
func Zip6[A, B, C, D, E, F any](a []A, b []B, c []C, d []D, e []E, f []F) []Tuple6[A, B, C, D, E, F]
```

Zip6 creates a slice of grouped elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/jujaA6GaJTp](https://go.dev/play/p/jujaA6GaJTp)

### Example: Zip6

```go
{
	result := Zip6([]string{"hello"}, []int{2}, []bool{true}, []foo{{bar: "bar"}}, []float64{4.2}, []string{"plop"})
	fmt.Printf("%v", result)

}
```

Output:

```text
[{hello 2 true {bar} 4.2 plop}]
```

## Zip7

```go
func Zip7[A, B, C, D, E, F, G any](a []A, b []B, c []C, d []D, e []E, f []F, g []G) []Tuple7[A, B, C, D, E, F, G]
```

Zip7 creates a slice of grouped elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/jujaA6GaJTp](https://go.dev/play/p/jujaA6GaJTp)

### Example: Zip7

```go
{
	result := Zip7([]string{"hello"}, []int{2}, []bool{true}, []foo{{bar: "bar"}}, []float64{4.2}, []string{"plop"}, []bool{false})
	fmt.Printf("%v", result)

}
```

Output:

```text
[{hello 2 true {bar} 4.2 plop false}]
```

## Zip8

```go
func Zip8[A, B, C, D, E, F, G, H any](a []A, b []B, c []C, d []D, e []E, f []F, g []G, h []H) []Tuple8[A, B, C, D, E, F, G, H]
```

Zip8 creates a slice of grouped elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/jujaA6GaJTp](https://go.dev/play/p/jujaA6GaJTp)

### Example: Zip8

```go
{
	result := Zip8([]string{"hello"}, []int{2}, []bool{true}, []foo{{bar: "bar"}}, []float64{4.2}, []string{"plop"}, []bool{false}, []int{42})
	fmt.Printf("%v", result)

}
```

Output:

```text
[{hello 2 true {bar} 4.2 plop false 42}]
```

## Zip9

```go
func Zip9[A, B, C, D, E, F, G, H, I any](a []A, b []B, c []C, d []D, e []E, f []F, g []G, h []H, in []I) []Tuple9[A, B, C, D, E, F, G, H, I]
```

Zip9 creates a slice of grouped elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/jujaA6GaJTp](https://go.dev/play/p/jujaA6GaJTp)

### Example: Zip9

```go
{
	result := Zip9([]string{"hello"}, []int{2}, []bool{true}, []foo{{bar: "bar"}}, []float64{4.2}, []string{"plop"}, []bool{false}, []int{42}, []string{"hello world"})
	fmt.Printf("%v", result)

}
```

Output:

```text
[{hello 2 true {bar} 4.2 plop false 42 hello world}]
```

## ZipBy2

```go
func ZipBy2[A, B, Out any](a []A, b []B, iteratee func(a A, b B) Out) []Out
```

ZipBy2 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/wlHur6yO8rR](https://go.dev/play/p/wlHur6yO8rR)

## ZipBy3

```go
func ZipBy3[A, B, C, Out any](a []A, b []B, c []C, iteratee func(a A, b B, c C) Out) []Out
```

ZipBy3 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/j9maveOnSQX](https://go.dev/play/p/j9maveOnSQX)

## ZipBy4

```go
func ZipBy4[A, B, C, D, Out any](a []A, b []B, c []C, d []D, iteratee func(a A, b B, c C, d D) Out) []Out
```

ZipBy4 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/Y1eF2Ke0Ayz](https://go.dev/play/p/Y1eF2Ke0Ayz)

## ZipBy5

```go
func ZipBy5[A, B, C, D, E, Out any](a []A, b []B, c []C, d []D, e []E, iteratee func(a A, b B, c C, d D, e E) Out) []Out
```

ZipBy5 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/SLynyalh5Oa](https://go.dev/play/p/SLynyalh5Oa)

## ZipBy6

```go
func ZipBy6[A, B, C, D, E, F, Out any](a []A, b []B, c []C, d []D, e []E, f []F, iteratee func(a A, b B, c C, d D, e E, f F) Out) []Out
```

ZipBy6 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/IK6KVgw9e-S](https://go.dev/play/p/IK6KVgw9e-S)

## ZipBy7

```go
func ZipBy7[A, B, C, D, E, F, G, Out any](a []A, b []B, c []C, d []D, e []E, f []F, g []G, iteratee func(a A, b B, c C, d D, e E, f F, g G) Out) []Out
```

ZipBy7 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/4uW6a2vXh8w](https://go.dev/play/p/4uW6a2vXh8w)

## ZipBy8

```go
func ZipBy8[A, B, C, D, E, F, G, H, Out any](a []A, b []B, c []C, d []D, e []E, f []F, g []G, h []H, iteratee func(a A, b B, c C, d D, e E, f F, g G, h H) Out) []Out
```

ZipBy8 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/tk8xW7XzY4v](https://go.dev/play/p/tk8xW7XzY4v)

## ZipBy9

```go
func ZipBy9[A, B, C, D, E, F, G, H, I, Out any](a []A, b []B, c []C, d []D, e []E, f []F, g []G, h []H, i []I, iteratee func(a A, b B, c C, d D, e E, f F, g G, h H, i I) Out) []Out
```

ZipBy9 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. Play: [https://go.dev/play/p/VGqjDmQ9YqX](https://go.dev/play/p/VGqjDmQ9YqX)

## ZipByErr2

```go
func ZipByErr2[A, B, Out any](a []A, b []B, iteratee func(a A, b B) (Out, error)) ([]Out, error)
```

ZipByErr2 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. It returns the first error returned by the iteratee.

### Example: ZipByErr2

```go
{
	result, err := ZipByErr2([]string{"a", "b", "c"}, []int{1, 2, 3}, func(a string, b int) (string, error) {
		if a == "b" {
			return "", errors.New("b is not allowed")
		}
		return fmt.Sprintf("%v-%v", a, b), nil
	})
	if err != nil {
		fmt.Printf("error: %v\n", err)
		return
	}
	for _, r := range result {
		fmt.Printf("%v\n", r)
	}

}
```

Output:

```text
error: b is not allowed
```

## ZipByErr3

```go
func ZipByErr3[A, B, C, Out any](a []A, b []B, c []C, iteratee func(a A, b B, c C) (Out, error)) ([]Out, error)
```

ZipByErr3 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. It returns the first error returned by the iteratee.

## ZipByErr4

```go
func ZipByErr4[A, B, C, D, Out any](a []A, b []B, c []C, d []D, iteratee func(a A, b B, c C, d D) (Out, error)) ([]Out, error)
```

ZipByErr4 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. It returns the first error returned by the iteratee.

## ZipByErr5

```go
func ZipByErr5[A, B, C, D, E, Out any](a []A, b []B, c []C, d []D, e []E, iteratee func(a A, b B, c C, d D, e E) (Out, error)) ([]Out, error)
```

ZipByErr5 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. It returns the first error returned by the iteratee.

## ZipByErr6

```go
func ZipByErr6[A, B, C, D, E, F, Out any](a []A, b []B, c []C, d []D, e []E, f []F, iteratee func(a A, b B, c C, d D, e E, f F) (Out, error)) ([]Out, error)
```

ZipByErr6 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. It returns the first error returned by the iteratee.

## ZipByErr7

```go
func ZipByErr7[A, B, C, D, E, F, G, Out any](a []A, b []B, c []C, d []D, e []E, f []F, g []G, iteratee func(a A, b B, c C, d D, e E, f F, g G) (Out, error)) ([]Out, error)
```

ZipByErr7 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. It returns the first error returned by the iteratee.

## ZipByErr8

```go
func ZipByErr8[A, B, C, D, E, F, G, H, Out any](a []A, b []B, c []C, d []D, e []E, f []F, g []G, h []H, iteratee func(a A, b B, c C, d D, e E, f F, g G, h H) (Out, error)) ([]Out, error)
```

ZipByErr8 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. It returns the first error returned by the iteratee.

## ZipByErr9

```go
func ZipByErr9[A, B, C, D, E, F, G, H, I, Out any](a []A, b []B, c []C, d []D, e []E, f []F, g []G, h []H, i []I, iteratee func(a A, b B, c C, d D, e E, f F, g G, h H, i I) (Out, error)) ([]Out, error)
```

ZipByErr9 creates a slice of transformed elements, the first of which contains the first elements of the given slices, the second of which contains the second elements of the given slices, and so on. When collections are different sizes, the Tuple attributes are filled with zero value. It returns the first error returned by the iteratee.

## Clonable

```go
type Clonable[T any] interface {
	Clone() T
}
```

Clonable defines a constraint of types having Clone() T method.

- `Clone: func() T`: 

## DispatchingStrategy

```go
type DispatchingStrategy[T any] func(msg T, index uint64, channels []<-chan T) int
```

DispatchingStrategy is a function that distributes messages to channels.

## Entry

```go
type Entry[K comparable, V any] struct {
	Key   K
	Value V
}
```

Entry defines a key/value pairs.

- `Key: K`: 
- `Value: V`: 

## Transaction

```go
type Transaction[T any] struct {
	// contains filtered or unexported fields
}
```

Transaction implements a Saga pattern.

## Process

```go
func (t *Transaction[T]) Process(state T) (T, error)
```

Process runs the Transaction steps and rollbacks in case of errors. Play: [https://go.dev/play/p/Qxrd7MGQGh1](https://go.dev/play/p/Qxrd7MGQGh1) [https://go.dev/play/p/xrHb2\_kMvTY](https://go.dev/play/p/xrHb2_kMvTY)

## Then

```go
func (t *Transaction[T]) Then(exec func(T) (T, error), onRollback func(T) T) *Transaction[T]
```

Then adds a step to the chain of callbacks. Returns the same Transaction. Play: [https://go.dev/play/p/Qxrd7MGQGh1](https://go.dev/play/p/Qxrd7MGQGh1) [https://go.dev/play/p/xrHb2\_kMvTY](https://go.dev/play/p/xrHb2_kMvTY)

### Example: Transaction

```go
{
	transaction := NewTransaction[int]().
		Then(
			func(state int) (int, error) {
				fmt.Println("step 1")
				return state + 10, nil
			},
			func(state int) int {
				fmt.Println("rollback 1")
				return state - 10
			},
		).
		Then(
			func(state int) (int, error) {
				fmt.Println("step 2")
				return state + 15, nil
			},
			func(state int) int {
				fmt.Println("rollback 2")
				return state - 15
			},
		).
		Then(
			func(state int) (int, error) {
				fmt.Println("step 3")

				if true {
					return state, errors.New("error")
				}

				return state + 42, nil
			},
			func(state int) int {
				fmt.Println("rollback 3")
				return state - 42
			},
		)

	_, _ = transaction.Process(-5)

}
```

Output:

```text
step 1
step 2
step 3
rollback 2
rollback 1
```

## Tuple2

```go
type Tuple2[A, B any] struct {
	A A
	B B
}
```

Tuple2 is a group of 2 elements (pair).

- `A: A`: 
- `B: B`: 

## Unpack

```go
func (t Tuple2[A, B]) Unpack() (A, B)
```

Unpack returns values contained in a tuple. Play: [https://go.dev/play/p/yrtn7QJTmL\_E](https://go.dev/play/p/yrtn7QJTmL_E)

## Tuple3

```go
type Tuple3[A, B, C any] struct {
	A A
	B B
	C C
}
```

Tuple3 is a group of 3 elements.

- `A: A`: 
- `B: B`: 
- `C: C`: 

## Unpack

```go
func (t Tuple3[A, B, C]) Unpack() (A, B, C)
```

Unpack returns values contained in a tuple. Play: [https://go.dev/play/p/yrtn7QJTmL\_E](https://go.dev/play/p/yrtn7QJTmL_E)

## Tuple4

```go
type Tuple4[A, B, C, D any] struct {
	A A
	B B
	C C
	D D
}
```

Tuple4 is a group of 4 elements.

- `A: A`: 
- `B: B`: 
- `C: C`: 
- `D: D`: 

## Unpack

```go
func (t Tuple4[A, B, C, D]) Unpack() (A, B, C, D)
```

Unpack returns values contained in a tuple. Play: [https://go.dev/play/p/yrtn7QJTmL\_E](https://go.dev/play/p/yrtn7QJTmL_E)

## Tuple5

```go
type Tuple5[A, B, C, D, E any] struct {
	A A
	B B
	C C
	D D
	E E
}
```

Tuple5 is a group of 5 elements.

- `A: A`: 
- `B: B`: 
- `C: C`: 
- `D: D`: 
- `E: E`: 

## Unpack

```go
func (t Tuple5[A, B, C, D, E]) Unpack() (A, B, C, D, E)
```

Unpack returns values contained in a tuple. Play: [https://go.dev/play/p/7J4KrtgtK3M](https://go.dev/play/p/7J4KrtgtK3M)

## Tuple6

```go
type Tuple6[A, B, C, D, E, F any] struct {
	A A
	B B
	C C
	D D
	E E
	F F
}
```

Tuple6 is a group of 6 elements.

- `A: A`: 
- `B: B`: 
- `C: C`: 
- `D: D`: 
- `E: E`: 
- `F: F`: 

## Unpack

```go
func (t Tuple6[A, B, C, D, E, F]) Unpack() (A, B, C, D, E, F)
```

Unpack returns values contained in a tuple. Play: [https://go.dev/play/p/7J4KrtgtK3M](https://go.dev/play/p/7J4KrtgtK3M)

## Tuple7

```go
type Tuple7[A, B, C, D, E, F, G any] struct {
	A A
	B B
	C C
	D D
	E E
	F F
	G G
}
```

Tuple7 is a group of 7 elements.

- `A: A`: 
- `B: B`: 
- `C: C`: 
- `D: D`: 
- `E: E`: 
- `F: F`: 
- `G: G`: 

## Unpack

```go
func (t Tuple7[A, B, C, D, E, F, G]) Unpack() (A, B, C, D, E, F, G)
```

Unpack returns values contained in a tuple. Play: [https://go.dev/play/p/Ow9Zgf\_zeiA](https://go.dev/play/p/Ow9Zgf_zeiA)

## Tuple8

```go
type Tuple8[A, B, C, D, E, F, G, H any] struct {
	A A
	B B
	C C
	D D
	E E
	F F
	G G
	H H
}
```

Tuple8 is a group of 8 elements.

- `A: A`: 
- `B: B`: 
- `C: C`: 
- `D: D`: 
- `E: E`: 
- `F: F`: 
- `G: G`: 
- `H: H`: 

## Unpack

```go
func (t Tuple8[A, B, C, D, E, F, G, H]) Unpack() (A, B, C, D, E, F, G, H)
```

Unpack returns values contained in a tuple. Play: [https://go.dev/play/p/Ow9Zgf\_zeiA](https://go.dev/play/p/Ow9Zgf_zeiA)

## Tuple9

```go
type Tuple9[A, B, C, D, E, F, G, H, I any] struct {
	A A
	B B
	C C
	D D
	E E
	F F
	G G
	H H
	I I
}
```

Tuple9 is a group of 9 elements.

- `A: A`: 
- `B: B`: 
- `C: C`: 
- `D: D`: 
- `E: E`: 
- `F: F`: 
- `G: G`: 
- `H: H`: 
- `I: I`: 

## Unpack

```go
func (t Tuple9[A, B, C, D, E, F, G, H, I]) Unpack() (A, B, C, D, E, F, G, H, I)
```

Unpack returns values contained in a tuple. Play: [https://go.dev/play/p/Ow9Zgf\_zeiA](https://go.dev/play/p/Ow9Zgf_zeiA)
