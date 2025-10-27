export abstract class Result<T, E> {
    abstract isSuccess(): this is Success<T, E>;
    abstract isFailure(): this is Failure<T, E>;

    abstract get value(): T;
    abstract get error(): E;

    static success<T, E>(value: T): Result<T, E> {
        return new Success(value);
    }

    static failure<T, E>(error: E): Result<T, E> {
        return new Failure(error);
    }
}

export class Success<T, E> extends Result<T, E> {
    constructor(private readonly _value: T) {
        super();
    }

    isSuccess(): this is Success<T, E> {
        return true;
    }

    isFailure(): this is Failure<T, E> {
        return false;
    }

    get value(): T {
        return this._value;
    }

    get error(): E {
        throw new Error("No error for Success");
    }
}

export class Failure<T, E> extends Result<T, E> {
    constructor(private readonly _error: E) {
        super();
    }

    isSuccess(): this is Success<T, E> {
        return false;
    }

    isFailure(): this is Failure<T, E> {
        return true;
    }

    get value(): T {
        throw new Error("No value for Failure");
    }

    get error(): E {
        return this._error;
    }
}


// src/app/core/result/unit.ts
export class Unit {
    private constructor() { }
    static readonly instance = new Unit();
}