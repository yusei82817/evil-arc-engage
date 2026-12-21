# EAE JavaScript Engine (initial subset)

This is a first-party JavaScript interpreter foundation. It does not call eval(), Function(), or a third-party JS runtime.

Implemented subset:
- lexical tokenization for comments, identifiers, strings, numbers and operators
- recursive-descent / precedence parser
- let / const / var, assignments, arrays, calls, member access
- if / else, while, functions, return, blocks
- bounded execution steps, loop iterations and call depth
- isolated lexical environment and selected built-ins
- limited custom document and console APIs
- inline and external classic script loading

Not implemented: full ECMAScript compatibility, modules, async/await, promises, generators, classes, proxies, symbols, typed arrays, complete coercion rules, browser event loop, complete DOM, or complete Web APIs. External scripts are fetched through the host Fetch API and remain subject to browser CORS policy. Storage is memory-only and is not persistent.

The interpreter intentionally exposes no window, globalThis, eval, Function, Node.js process APIs, filesystem, or arbitrary host globals.
