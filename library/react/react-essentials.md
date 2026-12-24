---
title: React essentials
summary: Components, state and the rules that prevent most bugs.
order: 1
---

# React essentials

- A component is a function that turns data into interface.
- **Props** come from the parent. **State** belongs to the component and changes over time.
- Never change state directly. Create a new value.
- Keep state close to where it is used. Move it up only when two components share it.
- If you can calculate a value from props or state, do not store it.
- Call hooks at the top of a component, never inside conditions or loops.
- Give list items a stable `key` from the data, not the index.

## State without duplicates

```tsx
function Cart({items}: {items: Item[]}) {
  const [query, setQuery] = useState('');

  // Calculated, so it can never be out of date
  const visible = items.filter(item => item.name.includes(query));

  return (
    <>
      <label>
        Search <input value={query} onChange={e => setQuery(e.target.value)} />
      </label>
      {visible.length === 0 ? (
        <p>No items match your search.</p>
      ) : (
        <ul>{visible.map(item => <li key={item.id}>{item.name}</li>)}</ul>
      )}
    </>
  );
}
```

## Update from the previous value

```tsx
setCount(current => current + 1);
setItems(current => current.filter(item => item.id !== id));
```

## Where should this data live?

| Data | Place |
| --- | --- |
| Open menu, typed text | `useState` |
| Search, filters, page number | The URL |
| Data from your API | Your framework's loader or a query library |
| Theme, current user | Context |
| State with many related changes | `useReducer` |
