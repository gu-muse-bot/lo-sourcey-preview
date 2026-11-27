# internal/xtime

## NewFakeClock

```go
func NewFakeClock() *FakeClock
```

## NewFakeClockAt

```go
func NewFakeClockAt(t time.Time) *FakeClock
```

## NewRealClock

```go
func NewRealClock() *RealClock
```

## Now

```go
func Now() time.Time
```

## SetClock

```go
func SetClock(c Clock)
```

## Since

```go
func Since(t time.Time) time.Duration
```

## Sleep

```go
func Sleep(d time.Duration)
```

## Until

```go
func Until(t time.Time) time.Duration
```

## Clock

```go
type Clock interface {
	Now() time.Time
	Since(t time.Time) time.Duration
	Until(t time.Time) time.Duration
	Sleep(d time.Duration)
}
```

- `Now: func() time.Time`: 
- `Since: func(t time.Time) time.Duration`: 
- `Until: func(t time.Time) time.Duration`: 
- `Sleep: func(d time.Duration)`: 

## FakeClock

```go
type FakeClock struct {
	// contains filtered or unexported fields
}
```

## Now

```go
func (c *FakeClock) Now() time.Time
```

## Since

```go
func (c *FakeClock) Since(t time.Time) time.Duration
```

## Sleep

```go
func (c *FakeClock) Sleep(d time.Duration)
```

## Until

```go
func (c *FakeClock) Until(t time.Time) time.Duration
```

## RealClock

```go
type RealClock struct {
	// contains filtered or unexported fields
}
```

## Now

```go
func (c *RealClock) Now() time.Time
```

## Since

```go
func (c *RealClock) Since(t time.Time) time.Duration
```

## Sleep

```go
func (c *RealClock) Sleep(d time.Duration)
```

## Until

```go
func (c *RealClock) Until(t time.Time) time.Duration
```
