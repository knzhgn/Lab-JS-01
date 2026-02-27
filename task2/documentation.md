# Lab 1.2: Provider Pattern Implementation — Documentation

## How This Follows the Provider Pattern (Ch. 1)

Ch. 1, "An Everyday Use Case for Design Patterns" presents the Provider Pattern as a solution to **prop drilling** — the problem where data must be passed through every intermediate component in a tree, even if those components don't need the data themselves.

This implementation uses React's Context API to create a single `UserContext` that holds user info, permissions, and theme preferences. The `UserProvider` component wraps the entire component tree, and any nested component can access the shared data by calling the `useUser()` hook — without receiving any props from parent components.

## The Problem It Solves

Without the Provider Pattern, passing user data to `UserMenu` (which is 3 levels deep) requires:
`App` → `Dashboard` → `Header` → `UserMenu` (all passing `user` as a prop)

With the Provider Pattern, `UserMenu` calls `useUser()` directly. The intermediate components (`Dashboard`, `Header`) do not need to know about `user` at all unless they use it themselves.

## Benefits Over Traditional Prop Passing

1. **Decoupling** — Components are not responsible for forwarding data they don't use
2. **Maintainability** — Adding a new field to user context only requires changing the Provider, not every intermediate component
3. **Scalability** — New consumer components can be added at any depth without refactoring the tree

## Reference

This implementation directly applies the pattern described in Ch. 1, "An Everyday Use Case for Design Patterns", where the textbook demonstrates how the Provider Pattern eliminates prop drilling in React applications through context-based state distribution.
