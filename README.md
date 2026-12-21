# Task for theme RxJS. Basics

Create an observable in **emitter.js** and export it.

- Emit `"tick"` once per second. The first value is emitted after 1 second, not immediately.
- After 5.5 seconds, error with `new Error("Explosion!")`. That is five `"tick"` values (at 1s, 2s, 3s, 4s, and 5s), then the error. Do not emit a sixth tick.

In **main.js**, build a pipeline with `pipe` and operators imported from `rxjs`, then subscribe:

- `map`: values in even positions become `"tock"`. Positions start at 1, so the sequence is `"tick"`, `"tock"`, `"tick"`, `"tock"`, `"tick"`.
- `catchError`: turn the error into the next value `error.message` (`"Explosion!"`) so the stream completes.
- On every next value, `console.log` that value.
- On completion, `console.log("Observer got a complete notification")`.
