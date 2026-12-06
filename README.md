# Arabic Smart Business Toolkit

A small, dependency-free JavaScript toolkit for Arabic-first business applications. Early-stage version 0.1.0; no adoption or download figures are claimed.

## Features
- Normalize Arabic and Persian digits for forms.
- Format integer Iraqi dinar (IQD) amounts.
- Validate inventory adjustments and flag low stock.
- Calculate loyalty stamps and redeem earned rewards.
- Calculate session charges with configurable minimum time and billing intervals.
- RTL browser example, with no network dependencies.

## Quick start
Requires Node.js 18+ for tests. Clone or download the repository, then run `npm test`.

```js
import { normalizeDigits, inventoryChange, sessionCharge } from './src/index.js';
normalizeDigits('١٢٣'); // '123'
inventoryChange(10, -3); // 7
sessionCharge(31, 6000); // { billedMinutes: 45, amount: 4500 }
```

To view the Arabic example locally: `python3 -m http.server 8000` from the project root, then open `http://localhost:8000/examples/`.

## Limitations
These are pure utility functions, not a database, payment system, authentication service, QR generator or synchronization engine. In production, validate input and enforce inventory and reward changes atomically on the server. Only call sessionCharge after a session has actually started. Never use the browser example as an authoritative billing system.

## Roadmap
QR generation, real-time integration adapters, additional Arabic locale examples, and accessibility testing. Contributions and feedback are welcome. Please do not submit private business code, credentials or customer data.

## العربية
مجموعة أدوات مفتوحة المصدر لتطبيقات الأعمال العربية: تحويل الأرقام، تنسيق الدينار العراقي، حساب المخزون والولاء وأجور الجلسات. هذه نسخة أولية مستقلة ولا تحتوي على بيانات متاجر أو عملاء. شغّل الاختبارات باستخدام `npm test`. مثال الواجهة العربية موجود في مجلد `examples`.

## License
MIT. See LICENSE.
