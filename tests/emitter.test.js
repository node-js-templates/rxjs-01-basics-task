jest.useFakeTimers();

const clock$ = require("../emitter");

const ticks = (count) => Array.from({ length: count }, () => "tick");

describe("emitter", () => {
  it("emits tick each second and errors with Explosion at 5.5 seconds", () => {
    expect(typeof clock$?.subscribe).toBe("function");

    const actual = [];
    let error;
    clock$.subscribe({
      next: (value) => actual.push(value),
      error: (err) => {
        error = err;
      },
    });

    expect(actual).toEqual([]);

    jest.advanceTimersByTime(999);
    expect(actual).toEqual([]);
    expect(error).toBeUndefined();

    jest.advanceTimersByTime(1);
    expect(actual).toEqual(ticks(1));

    jest.advanceTimersByTime(1000);
    expect(actual).toEqual(ticks(2));

    jest.advanceTimersByTime(1000);
    expect(actual).toEqual(ticks(3));

    jest.advanceTimersByTime(1000);
    expect(actual).toEqual(ticks(4));

    jest.advanceTimersByTime(1000);
    expect(actual).toEqual(ticks(5));
    expect(error).toBeUndefined();

    jest.advanceTimersByTime(499);
    expect(actual).toEqual(ticks(5));
    expect(error).toBeUndefined();

    jest.advanceTimersByTime(1);
    expect(error).toEqual(new Error("Explosion!"));
    expect(actual).toEqual(ticks(5));

    jest.advanceTimersByTime(1500);
    expect(actual).toEqual(ticks(5));
    expect(error).toEqual(new Error("Explosion!"));
  });
});
