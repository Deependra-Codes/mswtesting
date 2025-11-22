# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e6]:
      - link "🛍️ TDD Store" [ref=e7] [cursor=pointer]:
        - /url: /
      - navigation [ref=e8]:
        - link "Home" [ref=e9] [cursor=pointer]:
          - /url: /
        - link "Shopping cart" [active] [ref=e10] [cursor=pointer]:
          - /url: /cart
          - img [ref=e11]
          - text: Cart
  - main [ref=e13]:
    - generic [ref=e14]:
      - generic [ref=e15]:
        - heading "Shopping Cart" [level=1] [ref=e16]
        - paragraph [ref=e17]: Review your items before checkout
      - generic [ref=e18]:
        - img [ref=e20]
        - paragraph [ref=e22]: Your cart is empty.
        - paragraph [ref=e23]: Add some products to get started!
        - button "Continue Shopping" [ref=e24] [cursor=pointer]
```