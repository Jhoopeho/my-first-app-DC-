## Answers

1. **Why do we `await params` in Next.js 16?**

   In Next.js 16, route parameters may be asynchronous, so I use `await params` before reading values such as the project slug.

2. **When do `loading.tsx` and `error.tsx` show?**

   `loading.tsx` shows a route is waiting for its page content while `error.tsx` shows when that route throws an unexpected error.

3. **Why must `error.tsx` start with `"use client"`?**

   `error.tsx` needs client-side behavior so the Try again button can use `retry` and let the user try again.
