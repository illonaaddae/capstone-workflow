### CRITICAL (Must Fix)
- [ ] File: UserCard.jsx, Line 9: Add `aria-label` utilizing the `name` prop to provide screen reader context for the action button. (Estimated: 5min)
- [ ] File: UserCard.jsx, Line 11: Update `bg-gray-400` and `bg-green-500` to darker shades (e.g., `bg-gray-600`, `bg-green-700`) to meet WCAG AA contrast ratio requirements. (Estimated: 5min)

### WARNING (Should Fix)
- [ ] File: UserCard.jsx, Line 11: Add explicit Tailwind focus utility classes (`focus:outline-none focus:ring-2 focus:ring-blue-500`) for keyboard navigation visibility. (Estimated: 5min)
- [ ] File: UserCard.jsx, Line 6: Review the use of the `<h3>` tag to ensure it doesn't violate document outline hierarchies when placed in a broader application layout. (Estimated: 5min)

### RECOMMENDATION (Nice to Have)
- [ ] File: UserCard.jsx, Line 11: Add hover interaction states (e.g., `hover:bg-green-600`, `hover:bg-gray-500`) to help mouse users identify clickability. (Estimated: 5min)

### TEST COVERAGE GAPS
- [ ] File: UserCard.test.jsx: Add a test specifically verifying that the `aria-label` is present and rendered correctly on the button (e.g. `expect(button).toHaveAttribute('aria-label', ...)`). (Estimated: 10min)
