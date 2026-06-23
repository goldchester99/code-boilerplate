# Code Boilerplate

Reusable utility functions for Node.js projects. Copy-paste ready, minimal dependencies, framework-agnostic.

**Requirements:** Node.js >= 18, ESModule

---

## Install

```bash
npm install
```

Copy `.env.example` to `.env` and fill in the values.

---

## Modules

### `auth/`

```js
import { hashPassword, verifyPassword, generateToken, verifyToken, registerUser, loginUser } from './auth/index.js';

const hash = await hashPassword('MyPass123');
const isMatch = await verifyPassword('MyPass123', hash);        // true

const token = generateToken(userId);                             // requires JWT_SECRET in env
const payload = verifyToken(token);                              // { id, iat, exp }

const { user, token } = await registerUser(email, pass, Model); // throws 409 if email exists
const { user, token } = await loginUser(email, pass, Model);    // throws 401 if invalid
```

---

### `validation/`

```js
import { validateEmail, validatePassword, validateUsername, validateForm, sanitizeInput } from './validation/index.js';

validateEmail('user@example.com');   // true
validatePassword('MyPass123');       // true — min 8, 1 uppercase, 1 number
validateUsername('john_doe');        // false — underscore not allowed (alphanumeric only)

const errors = validateForm({ email: '', age: 15 }, {
  email: { required: true },
  age:   { type: 'number', min: 18 },
});
// { email: 'email is required.', age: 'age must be at least 18.' }

sanitizeInput('  <script>alert(1)</script>  '); // '&lt;script&gt;alert(1)&lt;&#x2F;script&gt;'
```

---

### `errors/`

```js
import { AppError, catchAsync, errorHandler, notFoundHandler } from './errors/index.js';

// In a route
throw new AppError('User not found.', 404);

// Wrap async route handlers
app.get('/users/:id', catchAsync(async (req, res) => {
  // no try/catch needed — errors forwarded to errorHandler
}));

// Register at the end of your Express app
app.use(notFoundHandler);
app.use(errorHandler);
```

---

### `api/`

```js
import { successResponse, errorResponse, paginate, paginatedResponse, queryBuilder } from './api/index.js';

res.json(successResponse(user, 'User fetched.', 200));
res.json(errorResponse('Not found.', 404));

const { skip, limit, page } = paginate(req.query.page, req.query.limit);
const users = await User.find().skip(skip).limit(limit);
res.json(paginatedResponse(users, total, page, limit));

const { query, sort } = queryBuilder({ status: 'active' }, 'createdAt', 'desc');
```

---

### `constants/`

```js
import { HTTP_STATUS, ERROR_MESSAGES, ROLES, USER_STATUS, PAGINATION } from './constants/index.js';

HTTP_STATUS.NOT_FOUND          // 404
ERROR_MESSAGES.INVALID_CREDENTIALS
ROLES.ADMIN                    // 'admin'
USER_STATUS.ACTIVE             // 'active'
PAGINATION.DEFAULT_LIMIT       // 10
```

---

### `utils/`

```js
import { generateSlug, generateId, formatDate, parseDate, compareDate, capitalize, truncate, formatCurrency, formatDecimal } from './utils/index.js';

generateSlug('Hello World!');             // 'hello-world'
generateId('usr');                        // 'usr_3f2a1b4c...'

formatDate(new Date(), 'DD/MM/YYYY');     // '23/06/2026'
parseDate('2026-01-01');                  // Date object
compareDate('2026-01-01', '2026-06-01'); // -1

capitalize('hello world');               // 'Hello world'
truncate('Long text here...', 10);       // 'Long te...'

formatCurrency(150000, 'id-ID', 'IDR'); // 'Rp 150.000'
formatDecimal(3.14159, 2);              // 3.14
```

---

### `config/`

```js
import { loadEnv, validateEnv, getConfig } from './config/index.js';

loadEnv();                                        // load .env
validateEnv(['JWT_SECRET', 'PORT']);              // throws if missing

const config = getConfig();
config.isDev    // true
config.port     // 3000
config.jwt      // { secret, expiresIn }
config.cors     // { origins: [...] }
```

---

### `middleware/`

```js
import { corsSetup, helmetSetup, xssProtection, requestSanitizer } from './middleware/index.js';

app.use(helmetSetup());       // security headers
app.use(corsSetup());         // CORS from CORS_ORIGINS env
app.use(xssProtection());     // strip script tags from body/query/params
app.use(requestSanitizer());  // validator.escape() all body strings
```

---

## Typical Express Setup

```js
import express from 'express';
import { loadEnv, validateEnv, getConfig } from './config/index.js';
import { corsSetup, helmetSetup, xssProtection, requestSanitizer } from './middleware/index.js';
import { notFoundHandler, errorHandler } from './errors/index.js';

loadEnv();
validateEnv(['JWT_SECRET']);

const app = express();
const config = getConfig();

app.use(express.json());
app.use(helmetSetup());
app.use(corsSetup());
app.use(xssProtection());
app.use(requestSanitizer());

// ... your routes here

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(config.port, () => console.log(`Running on port ${config.port}`));
```

---

## Security Notes

- `JWT_SECRET` minimum 32 characters
- bcrypt salt rounds: 10
- CORS: only allow origins listed in `CORS_ORIGINS`
- Always mount `helmetSetup()` in production
