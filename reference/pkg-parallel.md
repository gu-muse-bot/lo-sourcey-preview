# parallel

## ForEach

```go
func ForEach[T any](collection []T, callback func(item T, index int))
```

ForEach iterates over elements of collection and invokes callback for each element. `iteratee` is called in parallel. Play: [https://go.dev/play/p/sCJaB3quRMC](https://go.dev/play/p/sCJaB3quRMC)

## GroupBy

```go
func GroupBy[T any, U comparable, Slice ~[]T](collection Slice, iteratee func(item T) U) map[U]Slice
```

GroupBy returns an object composed of keys generated from the results of running each element of collection through iteratee. The order of grouped values is determined by the order they occur in the collection. `iteratee` is called in parallel. Play: [https://go.dev/play/p/EkyvA0gw4dj](https://go.dev/play/p/EkyvA0gw4dj)

## Map

```go
func Map[T, R any](collection []T, transform func(item T, index int) R) []R
```

Map manipulates a slice and transforms it to a slice of another type. `transform` is called in parallel. Result keep the same order. Play: [https://go.dev/play/p/sCJaB3quRMC](https://go.dev/play/p/sCJaB3quRMC)

## PartitionBy

```go
func PartitionBy[T any, K comparable, Slice ~[]T](collection Slice, iteratee func(item T) K) []Slice
```

PartitionBy returns a slice of elements split into groups. The order of grouped values is determined by the order they occur in collection. The grouping is generated from the results of running each element of collection through iteratee. The order of groups is determined by their first appearance in the collection. `iteratee` is called in parallel. Play: [https://go.dev/play/p/GwBQdMgx2nC](https://go.dev/play/p/GwBQdMgx2nC)

## Times

```go
func Times[T any](count int, iteratee func(index int) T) []T
```

Times invokes the iteratee n times, returning a slice of the results of each invocation. The iteratee is invoked with index as argument. `iteratee` is called in parallel. Play: [https://go.dev/play/p/ZNnWNcJ4Au-](https://go.dev/play/p/ZNnWNcJ4Au-)
