# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\api.spec.ts >> Accounts API Tests >> @api verify the account details
- Location: tests\api\api.spec.ts:52:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "CHECKING"
Received: "LOAN"
```

# Test source

```ts
  1  | import { expect, APIResponse } from '@playwright/test';
  2  | export class Assert {
  3  |     static verifyStatusCode(
  4  |         response: APIResponse,
  5  |         expectedStatus: number
  6  |     ) {
  7  |         expect(response.status()).toBe(expectedStatus);
  8  |     }
  9  |     static verifyaccno(actualId: number,
  10 |         expectedId: number) {
  11 |         expect(actualId).toBe(expectedId);
  12 |     }
  13 |     static verifyBalance(
  14 |         actualBalance: number,
  15 |         expectedBalance: number
  16 |     ) {
  17 |         expect(actualBalance).toBe(expectedBalance);
  18 |     }
  19 |     static verifyAccountType(
  20 |         actualType: string,
  21 |         expectedType: string
  22 |     ) {
> 23 |         expect(actualType).toBe(expectedType);
     |                            ^ Error: expect(received).toBe(expected) // Object.is equality
  24 |     }
  25 | 
  26 | 
  27 | }
```