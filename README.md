<p align="center">
  <a href="https://www.watchlog.dev"><img src="images/banner.png" alt="Watch Search API by Watchlog" width="100%"></a>
</p>

# Watch Search API

[![Get API key](https://img.shields.io/badge/Watchlog-Get%20an%20API%20key-111827)](https://www.watchlog.dev/signup) [![API docs](https://img.shields.io/badge/Docs-API%20reference-0EA5E9)](https://www.watchlog.dev/docs) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **Watchlog Watch Search API** returns the watch models matching your keywords (by reference number, with the lowest asking price) then current listings, so you can find what to track.

- **Search Watches** — Watch models matching the keywords first (watch_id is their reference number, price the lowest asking price last seen across the whole market), then current listings (watch_id is the listing id, price its asking price), to find what to track.

Use it to let users pick a watch by name before tracking it, or to turn a model name into a reference number.

| Endpoint | Request | Cost |
|---|---|---|
| [Search Watches](#search-watches) | `GET /search` | Free |

## Table of contents

- [How it works](#how-it-works)
- [Search Watches](#search-watches)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Use cases](#use-cases)
- [Why Watchlog?](#why-watchlog)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related repositories](#related-repositories)
- [Support](#support)

## How it works

1. **[Create a Watchlog account](https://www.watchlog.dev/signup)** and copy your API key from [your account](https://www.watchlog.dev/app#api).
2. **Call `https://www.watchlog.dev/api/v1`** with the header `Authorization: Bearer YOUR_API_KEY`.
3. **Use the result** in your app, or let Watchlog email you when a price moves.

```bash
export WATCHLOG_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

## Search Watches

Watch models matching the keywords first (watch_id is their reference number, price the lowest asking price last seen across the whole market), then current listings (watch_id is the listing id, price its asking price), to find what to track. Add filters to a model's reference to track it in one condition or sellers' region (126610LN:used:europe). Free, limited to 30 searches per hour.

`GET https://www.watchlog.dev/api/v1/search` · **Free** · [API reference](https://www.watchlog.dev/docs)

### Request parameters

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `query` | query | string | ✅ | Keywords |
| `marketplace` | query | string (`com`, `eu`, `co.uk`) | — | Currency of the prices: com (USD), eu (EUR), co.uk (GBP) |

### Python example

```python
import os

import requests

API_KEY = os.environ["WATCHLOG_API_KEY"]
HEADERS = {"Authorization": f"Bearer {API_KEY}"}

response = requests.get(
    "https://www.watchlog.dev/api/v1/search",
    headers=HEADERS,
    params={
        "query": "submariner",
        "marketplace": "com",
    },
    timeout=120,
)
response.raise_for_status()

data = response.json()
print(data)
```

### TypeScript example

```typescript
type SearchWatches = {
  results?: {
    watch_id?: string;
    title?: string;
    image?: string;
    price?: number;
    currency?: string;
    rating?: number;
    reviews_count?: number;
  }[];
};

const headers = { Authorization: `Bearer ${process.env.WATCHLOG_API_KEY!}`, "Content-Type": "application/json" };

const params = new URLSearchParams({
  "query": "submariner",
  "marketplace": "com",
});

const response = await fetch(`https://www.watchlog.dev/api/v1/search?${params}`, { headers });
if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);

const data = (await response.json()) as SearchWatches;
console.log(data);
```

### Output example

Example response from the API reference, abridged.

```json
{
  "results": [
    {
      "watch_id": "126610LN",
      "title": "Rolex Submariner Date 126610LN",
      "image": null,
      "price": 14100,
      "currency": "USD",
      "rating": null,
      "reviews_count": null
    },
    {
      "watch_id": "id49860660",
      "title": "Rolex Submariner Date 41mm Ceramic 126610LN",
      "image": null,
      "price": 14450,
      "currency": "USD",
      "rating": null,
      "reviews_count": null
    }
  ]
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `results[]` | object[] |  |
| `results[].watch_id` | string | watch reference number (126610LN), optionally narrowed to a condition and sellers' region (126610LN:used:europe), or listing id (id49860660), to track or read i |
| `results[].title` | string | Model or listing name |
| `results[].image` | string | Main product image |
| `results[].price` | number | A model's lowest asking price last seen across the whole market, or the listing's asking price |
| `results[].currency` | string | ISO 4217 code of the marketplace |
| `results[].rating` | number | Always null for watches |
| `results[].reviews_count` | integer | Always null for watches |

## Code examples in other languages

Ready-to-run examples live in [`examples/`](examples); each reads your key from `WATCHLOG_API_KEY`.

| Language | `search` |
|---|---|
| cURL (Bash) | [search.sh](examples/curl/search.sh) |
| PHP | [search.php](examples/php/search.php) |
| C# | [Search.cs](examples/csharp/Search.cs) |
| Go | [search.go](examples/go/search.go) |
| Java | [SearchExample.java](examples/java/SearchExample.java) |
| Ruby | [search.rb](examples/ruby/search.rb) |
| Node.js | [search.mjs](examples/nodejs/search.mjs) |

## Use cases

- **Reference lookup** — Turn "Submariner" or "Speedmaster" into reference numbers.
- **Watch pickers** — Let users search watches from your app, then track what they choose.
- **Quick pricing** — See the lowest asking price of a model in one call.

## Why Watchlog?

- **Track a model or a single listing** — a reference number is priced at the lowest asking price across the market; a listing at its own asking price until it's sold.
- **Compare like with like** — narrow a reference to new or pre-owned watches and to the sellers' region or country (`126610LN:used:europe`), each with its own price history.
- **Price history for any reference** — read every price Watchlog has seen, free and without tracking the watch.
- **Alerts by email** — price drops, target prices and watches back on the market.
- **Pay for what you check** — each price check costs 1 credit (about 30 credits a month for a watch checked daily) and failed checks are refunded. Free for 50 products.
- **Use it your way** — the same API key works with the REST API, the MCP server and the Chrome extension.
- **Copy-paste examples** — Python and TypeScript in each README, 7 more languages in `examples/`.

## FAQ

### How do I authenticate?

[Create a Watchlog account](https://www.watchlog.dev/signup), copy your API key from [your account](https://www.watchlog.dev/app#api) and send it as `Authorization: Bearer YOUR_API_KEY` with every request to `https://www.watchlog.dev/api/v1`. Keys start with `wlg_`.

### How much does it cost?

`GET /search`: Free. Watchlog is free for 50 products; a product checked daily uses about 30 credits a month and failed checks are refunded. See [Watchlog pricing](https://www.watchlog.dev/pricing).

### Is it really free?

Yes, no credit is used. It is limited to 30 searches per hour.

### What's the difference between a model and a listing?

A model's `watch_id` is its reference number (`126610LN`), priced at the lowest asking price across the market. A listing's `watch_id` is its id (`id49860660`), priced at its asking price.

### Which currencies are supported?

`marketplace` picks the currency of the prices: `com` (USD), `eu` (EUR) or `co.uk` (GBP).

### What can I track?

A watch model by its reference number (`126610LN`, `5711/1A-010`), optionally narrowed to a condition and the sellers' region (`126610LN:used:europe`), or one listing by its id (`id49860660`) or its link. Find both with `GET /search`.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use Watchlog from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@watchlogdev/sdk`](https://www.npmjs.com/package/@watchlogdev/sdk) | `npm install @watchlogdev/sdk` |
| Python | [`watchlogdev`](https://pypi.org/project/watchlogdev/) | `pip install watchlogdev` |
| Go | [`watchlog-go`](https://pkg.go.dev/github.com/watchlogdev/watchlog-go) | `go get github.com/watchlogdev/watchlog-go` |
| .NET | [`Watchlog`](https://www.nuget.org/packages/Watchlog) | `dotnet add package Watchlog` |
| Ruby | [`watchlogdev`](https://rubygems.org/gems/watchlogdev) | `gem install watchlogdev` |
| PHP | [`watchlogdev/sdk`](https://packagist.org/packages/watchlogdev/sdk) | `composer require watchlogdev/sdk` |
| Java | [`watchlog-java`](https://github.com/watchlogdev/watchlog-java) | build from source, see its README |
| CLI | [`@watchlogdev/cli`](https://www.npmjs.com/package/@watchlogdev/cli) | `npm install -g @watchlogdev/cli` |
| MCP server | [`@watchlogdev/mcp`](https://www.npmjs.com/package/@watchlogdev/mcp) | `npx -y @watchlogdev/mcp` |

## Related repositories

- [Watch Price Tracker API](https://github.com/watchlogdev/watch-price-tracker-api)
- [Watch Price History API](https://github.com/watchlogdev/watch-price-history-api)
- [Watch Price Alerts API](https://github.com/watchlogdev/watch-price-alerts-api)
- [All Watchlog repositories](https://github.com/watchlogdev)

## Support

- 📚 Read the [API reference](https://www.watchlog.dev/docs).
- ✉️ Write to [contact@watchlog.dev](mailto:contact@watchlog.dev).
- 🔑 [Get your API key](https://www.watchlog.dev/signup).

---

<p align="center">
  <a href="https://www.watchlog.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="Watchlog" height="28">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.watchlog.dev">Watchlog</a>. Examples are released under the MIT license.</sub>
</p>
