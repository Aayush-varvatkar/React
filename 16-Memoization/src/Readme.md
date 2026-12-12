
Memoization in React

> Memoization is an optimization technique in which the result of a calculation or function is stored and reused instead of recalculating or rerendering it unnecessarily.


1. React.memo()
prevents unnecessary re-renders of a component when its props have not changed.
  >   React memo only works on static component.. if the components changes of updates.. memo dosen't work

2. useCallback()
memoizes a function reference and returns the same function between renders until one of its dependencies changes.

3. useMemo()
memoizes the result of a calculation and reuses it until one of its dependencies changes.
