# Comments

Use JSDoc for TypeScript, KDoc for Kotlin, Javadoc for Java and docstrings for Python. Default to English unless the project uses another language.

- For Python, follow the project's docstring style. Default to Google-style `Args`, `Returns` and `Raises` sections. Skip implicit `self` and `cls`. Document constructor arguments once on the class or `__init__` according to project conventions.
- Include interface, abstract and static methods. Inherited documentation suffices only when it covers the complete override contract.
- Describe parameter purpose without repeating types or visible defaults. Reserve `@return` or `@returns` for unclear results and `@throws` for exceptions callers must handle.
- Exclude `@see`, `@example`, `@author`, `@since`, `@version` and implementation details.
- Document protected, private and local helpers or callbacks only for subtle behavior or constraints. Record security assumptions and external contracts a maintainer might accidentally break.
