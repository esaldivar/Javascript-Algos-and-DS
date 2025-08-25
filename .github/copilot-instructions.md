# GitHub Copilot Instructions

These are coding guidelines for this repository. Copilot should follow them when generating suggestions.

## General Style
- Use **TypeScript** instead of plain JavaScript.
- Follow **ESLint** rules from `.eslintrc.json`.
- Always prefer `const` over `let` unless reassignment is required.
- Use camelCase for variables and functions, PascalCase for classes and interfaces.

## Documentation
- Every public function should include a JSDoc comment with parameters and return type.
- For React components, include a short comment describing the purpose of the component.

## Algorithms and Data Structures
- Use the following comments when generating a template for algorithms:
```ts
/**
 *1.Can I restate the problem in my own words?
 *2. What are the inputs that go into the problem?
 *3. What are the outputs that should come from the
 *solution to the problem?
 *4. Can the outputs be determined from the inputs? In other
 *words, do I have enough information to solve the
 *problem? 
 *5. How should I label the important pieces of data that are
 *a part of the problem?
**/
```


## React Guidelines
- Use functional components with hooks.
- Prefer `useState` and `useReducer` for state management.
- Don’t use `any` type. Always prefer specific types or `unknown`.
- Use named exports, avoid default exports.

## Error Handling
- Always handle async/await with `try/catch`.
- Provide meaningful error messages.

## Testing
- Write unit tests with **Jest** and **React Testing Library**.
- Each component should have a basic render test.
- Each utility function should have at least one test case.

## Example Pattern
```ts
/**
 * Adds two numbers together.
 * @param a - first number
 * @param b - second number
 * @returns the sum of a and b
 */
export function add(a: number, b: number): number {
  return a + b;
}
