# Lab 1.1: Pattern Audit — Analysis Report

**Student Name:** _____________________  
**Date:** _____________________

---

## Task 1: Pattern Identification

The provided legacy shopping cart code exhibits characteristics of a **Facade Pattern** (Structural) and an **ad-hoc proto-pattern** for state management.

**Facade Pattern (Structural):**  
The `checkout()` function acts as a simplified interface that orchestrates multiple internal operations. According to Ch. 6, "Structural Design Patterns", structural patterns "help ensure that when one part of a system changes, the entire structure need not change."

**Classification:**
- `checkout()` / `calculateTax()` → Facade (Structural)
- `cart`, `total`, `addItem()`, `removeItem()` → Proto-pattern (not yet a genuine pattern)

---

## Task 2: Rule of Three Evaluation

### 1. Fitness of Purpose
The code solves the immediate problem of cart management (adding/removing items, computing totals). However, the tax rate is hardcoded (0.08), making it unfit for environments where the rate varies. **Fitness of purpose: partial.**

### 2. Usefulness
**Benefits:** Simple, self-contained, no dependencies, immediate visual feedback.  
**Limitations:** Global state is fragile; tightly coupled display and data logic; `alert()` blocks UI; no error handling.  
**Assessment:** Limited usefulness in real-world applications.

### 3. Applicability
The code is entirely specific to a browser environment with specific DOM element IDs and a fixed 8% tax rate. Per Ch. 2, "Rule of Three", a pattern must be applicable in at least three different contexts. **Applicability: FAILS.**

---

## Task 3: Pattern-ity Tests (Ch. 2, "The Pattern Tests")

| Test | Result | Evidence |
|------|--------|----------|
| Solves a particular problem? | YES | Manages cart items, totals, and display |
| Does NOT have an obvious solution? | NO | A simple array with reduce() is equally obvious |
| Describes a proven concept? | NO | No evidence of reuse across multiple projects |
| Describes a relationship between structures? | PARTIAL | Functions relate loosely but no formal structure |

**Conclusion:** The code is a **proto-pattern** — it solves a specific problem but fails pattern-ity tests for "no obvious solution" and "proven concept."

---

## Task 4: Anti-Pattern Identification

**Anti-Pattern: Global Namespace Pollution** (Ch. 4, "Anti-Patterns in JavaScript")

`var cart = []` and `var total = 0` are defined in the global scope. Ch. 4 identifies this as a classic JavaScript anti-pattern that can lead to naming conflicts with other scripts.

**Proposed Solution:** Wrap implementation in an IIFE or ES6 Module (Module Pattern, Ch. 7):

```javascript
const ShoppingCart = (() => {
  let cart = [];
  let total = 0;
  return { addItem, removeItem, checkout };
})();
```

---

## Final Conclusion

This code represents a **proto-pattern**. It passes the "solves a particular problem" test but fails on universality, proven concept, and non-obvious solution. The global namespace pollution anti-pattern (Ch. 4) is present. With Module Pattern refactoring (Ch. 7), it could become a genuine pattern.

**References:** Ch. 1 "What Is a Pattern?"; Ch. 2 "Rule of Three"; Ch. 2 "The Pattern Tests"; Ch. 4 "Anti-Patterns in JavaScript"; Ch. 6 "Structural Design Patterns"
