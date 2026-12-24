---
title: Motion patterns
summary: Copyable CSS for the animations in the master guide.
order: 2
---

# Motion patterns

Animate `transform` and `opacity`, keep it short, and stop when reduced motion is on.

## Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## Fade up with stagger

```css
.item {
  animation: fade-up 400ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(var(--i, 0) * 50ms);
}
@keyframes fade-up {
  from { opacity: 0; transform: translateY(12px); }
}
```

Set `style="--i: 0"`, `--i: 1` and so on. Stop after about eight items so nobody waits.

## Hover lift

```css
.card { transition: transform 180ms ease-out; }
@media (hover: hover) {
  .card:hover { transform: translateY(-3px); }
}
```

## Spring

```css
.pop {
  transition: transform 500ms linear(0, 0.6 15%, 1.08 32%, 0.98 52%, 1.01 72%, 1);
}
```

## Animate on scroll

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal {
      animation: fade-up linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 60%;
    }
  }
}
```

Browsers without support show the content normally.

## View transition

```js
function changeView(update) {
  if (!document.startViewTransition) return update();
  document.startViewTransition(update);
}
```

In React, the update must be applied immediately: call `flushSync(() => setState(next))` inside `update`.

## Which one to use

| You want to show | Use |
| --- | --- |
| Something new appeared | Fade up or scale in |
| A list arrived | Stagger |
| This can be clicked | Hover lift |
| You moved to another view | View transition |
| A drag or a toggle finished | Spring |
