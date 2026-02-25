## Accessibility Audit Report

### Critical Issues (Must Fix)

**Issue 1: Missing Contextual ARIA Label**
- **File:** `UserCard.jsx`, Line 9
- **Problem:** The button text "Chat Now" or "Send Email" lacks context about who the action targets. For screen reader users navigating by buttons, this is ambiguous.
- **Fix:** Add an `aria-label` utilizing the `name` prop.
```jsx
<button 
  onClick={onClick}
  aria-label={`${isOnline ? 'Chat with' : 'Send email to'} ${name}`}
  className={`mt-2 px-4 py-2 text-white ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
>
  {isOnline ? 'Chat Now' : 'Send Email'}
</button>
```

**Issue 2: Color Contrast Failures**
- **File:** `UserCard.jsx`, Line 11
- **Problem:** The background colors `bg-gray-400` and `bg-green-500` with `text-white` fail WCAG AA minimum contrast ratio (4.5:1).
- **Fix:** Use darker shades for the background to ensure sufficient contrast.
```jsx
<button 
  onClick={onClick}
  aria-label={`${isOnline ? 'Chat with' : 'Send email to'} ${name}`}
  className={`mt-2 px-4 py-2 text-white ${isOnline ? 'bg-green-700' : 'bg-gray-600'}`}
>
  {isOnline ? 'Chat Now' : 'Send Email'}
</button>
```

### Warnings (Should Fix)

**Warning 1: No Explicit Focus Indicator**
- **File:** `UserCard.jsx`, Line 11
- **Problem:** Relying on default browser focus rings can lead to poor visibility for keyboard-only users.
- **Fix:** Add explicit Tailwind focus utility classes.
```jsx
<button 
  onClick={onClick}
  aria-label={`${isOnline ? 'Chat with' : 'Send email to'} ${name}`}
  className={`mt-2 px-4 py-2 text-white ${isOnline ? 'bg-green-700' : 'bg-gray-600'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
>
  {isOnline ? 'Chat Now' : 'Send Email'}
</button>
```

**Warning 2: Heading Level Architecture**
- **File:** `UserCard.jsx`, Line 6
- **Problem:** Using an `<h3>` component directly can violate document outline hierarchies if not placed inside an `<h2>` structure in your app. 
- **Fix:** Either expose it as an optional prop (`headingLevel`) or ensure consumers only use this card where an `<h3>` is logically valid.

### Recommendations (Nice to Have)

**Recommendation 1: Interactive hover states**
- **Suggestion:** Add hover interaction states (`hover:bg-green-600`, `hover:bg-gray-500`) to clarify to mouse users that the button is clickable.

### Test Coverage Gaps

**Missing Test 1: ARIA label testing**
- **File:** `UserCard.test.jsx`
- **Problem:** Existing tests ensure the button renders with plain text, but do not verify screen-reader label compliance. 
- **Fix:** Add an exact label test in the Accessibility section.
```javascript
it('has an accessible aria-label on the primary button', () => {
  render(<UserCard name="Jane Doe" role="Engineer" isOnline={false} onClick={() => {}} />);
  const button = screen.getByRole('button');
  expect(button).toHaveAttribute('aria-label', 'Send email to Jane Doe');
});
```
