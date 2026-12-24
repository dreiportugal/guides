---
title: Online store
summary: Payments, orders and delivery.
order: 7
---

# Checklist: Online store

Check this project against the checklist below. Look at the real code and settings, and do not guess. Tell me which items are done, missing or do not apply, with the proof. Then fix what you can, starting with security, and list what I must do myself.

- [ ] **Use a payment provider**: Card details go straight to the provider and never touch your server.
- [ ] **Calculate prices on the server**: Changing the price in the browser does not change what is charged.
- [ ] **Confirm payment by webhook**: Orders are marked paid only after a verified message from the provider.
- [ ] **Test failed payments**: Declined cards, closed tabs and double clicks all end correctly.
- [ ] **Show the full cost early**: Tax and delivery are visible before the last step.
- [ ] **Allow guest checkout**: People can buy without creating an account.
- [ ] **Do not oversell**: Two people cannot buy the last item at the same time.
- [ ] **Send receipts**: An order email arrives, and it does not land in spam.
- [ ] **Refund and delivery pages**: Both are easy to find before paying.
- [ ] **Test a real order**: You bought something with a real card, then refunded it.
- [ ] **Easy cancellation**: Subscriptions can be cancelled online without contacting you.
