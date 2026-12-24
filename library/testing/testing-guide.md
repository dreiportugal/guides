---
title: Testing guide
summary: What to test, and at which level.
order: 1
---

# Testing guide

| Level | Tests | How many |
| --- | --- | --- |
| Types and lint | Simple mistakes | Always on |
| Unit | Rules and calculations | Many |
| Integration | API with a real test database | Some |
| End to end | Sign up, pay, the main action | Few |
| By hand | How it feels on a real phone | Before each release |

## A good test

```ts
test('members get free delivery above 50', () => {
  const order = makeOrder({total: 60, isMember: true}); // prepare
  const fee = deliveryFee(order); // act
  expect(fee).toBe(0); // check
});
```

- The name says the rule in plain words.
- It tests one behavior.
- It gives the same result every time, alone or with others.
- It fails when the behavior breaks, and not when you rename something.

## Cases people forget

- Nothing, one and very many
- Zero, negative and very large numbers
- Emoji, long names and other alphabets
- Double clicks and the back button
- Slow or no internet
- Another time zone, and the end of the month
- Someone who is logged out or not allowed
- The other service is down

## Find elements like a user does

```ts
await page.getByRole('button', {name: 'Save changes'}).click();
await expect(page.getByText('Changes saved')).toBeVisible();
```
