import { AppError } from './App.error.js';

class ValidationError extends AppError {
  constructor(mongooseError) {
    super('Validation failed!', 400); // 400 Bad Request
    const errors = Object.values(mongooseError.errors).map((value) => ({
      field: value.path,
      message: value.message,
      value: value.value,
    }));
    this.errors = errors;
  }
}

export { ValidationError };
