export const ERROR_MESSAGES = {
  // Generic
  INTERNAL_SERVER_ERROR: 'Internal server error.',
  NOT_FOUND: 'Resource not found.',
  BAD_REQUEST: 'Invalid request data.',
  VALIDATION_FAILED: 'Validation failed.',

  // Auth
  UNAUTHORIZED: 'Authentication required.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  TOKEN_EXPIRED: 'Session expired. Please log in again.',
  TOKEN_INVALID: 'Invalid token.',
  TOKEN_MISSING: 'No token provided.',

  // User
  USER_NOT_FOUND: 'User not found.',
  USER_ALREADY_EXISTS: 'An account with this email already exists.',
  USER_INACTIVE: 'This account is inactive.',

  // Input
  EMAIL_INVALID: 'Invalid email address.',
  PASSWORD_TOO_WEAK: 'Password must be at least 8 characters, include 1 uppercase letter and 1 number.',
  USERNAME_INVALID: 'Username must be 3–20 alphanumeric characters.',
  FIELD_REQUIRED: 'This field is required.',

  // Rate limiting
  TOO_MANY_REQUESTS: 'Too many requests. Please try again later.',
};
