// GENERATED from the searchcode.ai customer API contract. Do not edit by hand.
// CLI command table, derived from the customer API contract.

export const COMMANDS = Object.freeze([
  {
    "name": "search",
    "operation": "searchSource",
    "routeId": "source_search_sync",
    "summary": "Search the source code of the public web",
    "credits": 5,
    "cost": "5 credits ($0.05)",
    "minTier": "free",
    "positional": [],
    "flags": [
      {
        "name": "q",
        "type": "string",
        "description": "Source substring or bounded literal expression",
        "required": true,
        "example": "js.stripe.com/v3"
      },
      {
        "name": "query_kind",
        "type": "string",
        "description": "literal or regex — regex needs Solo+",
        "required": false,
        "example": "literal"
      },
      {
        "name": "content_type",
        "type": "string",
        "description": "html, js, css, json, text, or xml",
        "required": false,
        "example": "js"
      },
      {
        "name": "site",
        "type": "string",
        "description": "Restrict to one registrable domain",
        "required": false,
        "example": "example.com"
      },
      {
        "name": "tld",
        "type": "string",
        "description": "TLD suffix filter",
        "required": false,
        "example": "gov"
      },
      {
        "name": "tech",
        "type": "string",
        "description": "Comma list; sites using ALL of these technologies",
        "required": false,
        "example": "React"
      },
      {
        "name": "category",
        "type": "string",
        "description": "Comma list; sites using ANY of these categories",
        "required": false,
        "example": "analytics"
      },
      {
        "name": "country",
        "type": "string",
        "description": "ISO country codes from hosting/ccTLD data; matches any listed country (CH = Switzerland, DE = Germany, PL = Poland).",
        "required": false,
        "example": "CH,DE,PL"
      },
      {
        "name": "max_results",
        "type": "integer",
        "description": "Raise the job's result cap past your plan's depth (Solo+; rows past the depth are priced per page when served)",
        "required": false,
        "example": "200000"
      },
      {
        "name": "limit",
        "type": "integer",
        "description": "Page size, clamped by tier result depth",
        "required": false,
        "example": "50"
      },
      {
        "name": "offset",
        "type": "integer",
        "description": "Rank-ordered offset",
        "required": false,
        "example": "0"
      }
    ],
    "required": [
      "q"
    ],
    "example": "searchcode search --q \"js.stripe.com/v3\""
  },
  {
    "name": "results",
    "operation": "searchResults",
    "routeId": "source_search_results",
    "summary": "Read the next page of a source search",
    "credits": 0,
    "cost": "0 credits ($0.00)",
    "minTier": "free",
    "positional": [
      {
        "name": "id",
        "description": "Search job id",
        "required": true
      }
    ],
    "flags": [
      {
        "name": "cursor",
        "type": "string",
        "description": "Opaque pagination cursor from the previous page",
        "required": false,
        "example": ""
      },
      {
        "name": "limit",
        "type": "integer",
        "description": "Rows per page",
        "required": false,
        "example": "50"
      },
      {
        "name": "include_headers",
        "type": "boolean",
        "description": "Include each row's raw HTTP response headers, which are left out by default",
        "required": false,
        "example": ""
      }
    ],
    "required": [
      "id"
    ],
    "example": "searchcode results <job-3f9c2e81>"
  },
  {
    "name": "count",
    "operation": "facetCount",
    "routeId": "facet_count",
    "summary": "Count the sites carrying one signal",
    "credits": 1,
    "cost": "1 credit ($0.01)",
    "minTier": "free",
    "positional": [],
    "flags": [
      {
        "name": "kind",
        "type": "string",
        "description": "tech, identifier, or request_host",
        "required": true,
        "example": "tech"
      },
      {
        "name": "signal",
        "type": "string",
        "description": "Facet value to count: a technology name in any case or its slug, a request host, or an identifier value",
        "required": true,
        "example": "google-analytics"
      },
      {
        "name": "id_type",
        "type": "string",
        "description": "Identifier family, required for identifier facets",
        "required": false,
        "example": "ga"
      }
    ],
    "required": [
      "kind",
      "signal"
    ],
    "example": "searchcode count --kind \"tech\" --signal \"google-analytics\""
  },
  {
    "name": "tech-sites",
    "operation": "techQuery",
    "routeId": "tech_query",
    "summary": "List every site using a technology",
    "credits": 3,
    "cost": "3 credits ($0.03)",
    "minTier": "free",
    "positional": [],
    "flags": [
      {
        "name": "name",
        "type": "string",
        "description": "Technology name in any case, or its slug; lists the sites whose homepage uses it, and says so with list_basis \"homepage\" (\"any_page\" while the homepage index is still being filled: then any crawled page counts). total_sites counts the listed sites, tech_pages each site's crawled pages with it (as of the last page count; null for a site first seen since). An unknown one is a 404 UNKNOWN_TECHNOLOGY listing close matches in suggestions, and is not charged",
        "required": false,
        "example": "Google Tag Manager"
      },
      {
        "name": "name_slug",
        "type": "string",
        "description": "Canonical route slug; an unknown slug is a 404 UNKNOWN_TECHNOLOGY with suggestions",
        "required": false,
        "example": "google-tag-manager"
      },
      {
        "name": "category",
        "type": "string",
        "description": "Detector category slug (mutually exclusive with name); matches the category on any crawled page",
        "required": false,
        "example": "ecommerce"
      },
      {
        "name": "tech",
        "type": "string",
        "description": "Comma list of up to 5 further technologies (names in any case, or slugs); a site's homepage must use ALL of them in addition to the selection. An unknown name is a 404 UNKNOWN_TECHNOLOGY with suggestions",
        "required": false,
        "example": "Klaviyo,Shopify"
      },
      {
        "name": "country",
        "type": "string",
        "description": "Comma-separated ISO country codes from hosting/ccTLD data; matches any listed country (CH = Switzerland, DE = Germany, PL = Poland).",
        "required": false,
        "example": "CH,DE,PL"
      },
      {
        "name": "limit",
        "type": "integer",
        "description": "Maximum rows",
        "required": false,
        "example": "50"
      },
      {
        "name": "offset",
        "type": "integer",
        "description": "Rank-ordered offset for paging; rows past your plan's result depth cost overage credits on Solo+ (1 per started 100 rows). Free stops at its depth: the page that reaches it sets result_cap_reached and more_rows_required_tier, and a page past it is empty, has a null total_sites, and costs nothing",
        "required": false,
        "example": "0"
      },
      {
        "name": "has_emails",
        "type": "boolean",
        "description": "true keeps only sites with harvested contact emails and returns them on each row (Scale+). Adds 5 credits to the call.",
        "required": false,
        "example": "true"
      }
    ],
    "required": [],
    "example": "searchcode tech-sites"
  },
  {
    "name": "export",
    "operation": "exportTechnology",
    "routeId": "domain_export",
    "summary": "Export matching domains in bulk",
    "credits": 5,
    "cost": "5 credits ($0.05)",
    "minTier": "enterprise",
    "positional": [],
    "flags": [
      {
        "name": "name",
        "type": "string",
        "description": "Technology name in any case, or its slug (or use name_slug / category); exports the sites whose homepage uses it (any crawled page while the homepage index is still being filled). An unknown one is a 404 UNKNOWN_TECHNOLOGY with suggestions",
        "required": false,
        "example": "Shopify"
      },
      {
        "name": "name_slug",
        "type": "string",
        "description": "Canonical technology slug",
        "required": false,
        "example": "shopify"
      },
      {
        "name": "category",
        "type": "string",
        "description": "Detector category slug instead of one technology; matches the category on any crawled page",
        "required": false,
        "example": "ecommerce"
      },
      {
        "name": "tech",
        "type": "string",
        "description": "Comma list of up to 5 further technologies the site's homepage must ALSO use",
        "required": false,
        "example": "Klaviyo"
      },
      {
        "name": "country",
        "type": "string",
        "description": "ISO country codes; matches any listed country",
        "required": false,
        "example": "DE,AT,CH"
      },
      {
        "name": "format",
        "type": "string",
        "description": "csv (default) or jsonl; rows capped at the plan's export row limit, rows past the result depth cost overage credits",
        "required": false,
        "example": "csv"
      }
    ],
    "required": [],
    "example": "searchcode export"
  },
  {
    "name": "profile",
    "operation": "techLookup",
    "routeId": "site_profile",
    "summary": "Show what one domain is built with",
    "credits": 3,
    "cost": "3 credits ($0.03)",
    "minTier": "pro",
    "positional": [],
    "flags": [
      {
        "name": "domain",
        "type": "string",
        "description": "Registrable domain to profile",
        "required": true,
        "example": "example.com"
      }
    ],
    "required": [
      "domain"
    ],
    "example": "searchcode profile --domain \"example.com\""
  },
  {
    "name": "profile-list",
    "operation": "siteList",
    "routeId": "site_list",
    "summary": "Page through one list of a domain profile",
    "credits": 1,
    "cost": "1 credit ($0.01)",
    "minTier": "pro",
    "positional": [],
    "flags": [
      {
        "name": "domain",
        "type": "string",
        "description": "Registrable domain whose list to page",
        "required": true,
        "example": "example.com"
      },
      {
        "name": "list",
        "type": "string",
        "description": "Which profile list: subdomains, request_hosts, pages, or emails (emails need Scale)",
        "required": true,
        "example": "subdomains"
      },
      {
        "name": "limit",
        "type": "integer",
        "description": "Maximum rows per page (1-500)",
        "required": false,
        "example": "100"
      },
      {
        "name": "offset",
        "type": "integer",
        "description": "Offset for paging; follow next_offset. Rows past your plan's result depth cost overage credits (1 per started 100 rows)",
        "required": false,
        "example": "0"
      }
    ],
    "required": [
      "domain",
      "list"
    ],
    "example": "searchcode profile-list --domain \"example.com\" --list \"subdomains\""
  },
  {
    "name": "read",
    "operation": "readSource",
    "routeId": "source_read",
    "summary": "Read the retained source behind a search hit",
    "credits": 5,
    "cost": "5 credits ($0.05)",
    "minTier": "pro",
    "positional": [
      {
        "name": "blob_hash",
        "description": "The 64-character blob hash of a search hit",
        "required": true
      }
    ],
    "flags": [
      {
        "name": "content_type",
        "type": "string",
        "description": "The hit's content type: html, js, css, json, text, or xml",
        "required": true,
        "example": "html"
      }
    ],
    "required": [
      "blob_hash",
      "content_type"
    ],
    "example": "searchcode read <3f9c2e81ab6d4c07e9a1b2c3d4e5f60718293a4b5c6d7e8f9a0b1c2d3e4f5061> --content_type \"html\""
  },
  {
    "name": "owner",
    "operation": "ownerGraph",
    "routeId": "owner_graph",
    "summary": "Find domains sharing a tracking identifier",
    "credits": 5,
    "cost": "5 credits ($0.05)",
    "minTier": "pro",
    "positional": [],
    "flags": [
      {
        "name": "id",
        "type": "string",
        "description": "Tracker/ad account id to resolve",
        "required": true,
        "example": "UA-7870337-1"
      },
      {
        "name": "id_type",
        "type": "string",
        "description": "Identifier family: ga, ga4, gtm, adsense, fb_pixel, google_ads, hotjar, mixpanel, segment, clarity, yandex_metrica",
        "required": true,
        "example": "ga"
      },
      {
        "name": "limit",
        "type": "integer",
        "description": "Maximum domains per page (1-500)",
        "required": false,
        "example": "50"
      },
      {
        "name": "offset",
        "type": "integer",
        "description": "Rank-ordered offset for paging; follow next_offset. Rows past your plan's result depth cost overage credits (1 per started 100 rows)",
        "required": false,
        "example": "0"
      }
    ],
    "required": [
      "id",
      "id_type"
    ],
    "example": "searchcode owner --id \"UA-7870337-1\" --id_type \"ga\""
  },
  {
    "name": "domains",
    "operation": "browseDomains",
    "routeId": "domain_browse",
    "summary": "Browse the ranked domain index",
    "credits": 1,
    "cost": "1 credit ($0.01)",
    "minTier": "free",
    "positional": [],
    "flags": [
      {
        "name": "q",
        "type": "string",
        "description": "Substring of the registrable domain (3+ chars)",
        "required": false,
        "example": "stripe"
      },
      {
        "name": "tld",
        "type": "string",
        "description": "TLD suffix filter",
        "required": false,
        "example": "com"
      },
      {
        "name": "tech",
        "type": "string",
        "description": "Restrict to sites using this one technology (name in any case, or slug); an unknown one is a 404 UNKNOWN_TECHNOLOGY listing close matches in suggestions, and is not charged. A comma list is a 400 INVALID_TECHNOLOGY_FILTER: use /tech?name=A&tech=B,C to require several",
        "required": false,
        "example": "React"
      },
      {
        "name": "country",
        "type": "string",
        "description": "Comma-separated ISO country codes from hosting/ccTLD data; matches any listed country (CH = Switzerland, DE = Germany, PL = Poland).",
        "required": false,
        "example": "CH,DE,PL"
      },
      {
        "name": "sort",
        "type": "string",
        "description": "Only rank is supported",
        "required": false,
        "example": "rank"
      },
      {
        "name": "limit",
        "type": "integer",
        "description": "Page size",
        "required": false,
        "example": "50"
      },
      {
        "name": "offset",
        "type": "integer",
        "description": "Row offset into the rank-ordered result. Free, Solo and Pro read only the first result_cap rows: the page that reaches the cap sets result_cap_reached and more_rows_required_tier, and a page past it is empty, has a null total, and costs nothing. Scale and Enterprise read at any depth; an offset page gets slower the deeper it starts, so walk deep result sets with cursor instead.",
        "required": false,
        "example": "0"
      },
      {
        "name": "cursor",
        "type": "string",
        "description": "Opaque next_cursor / previous_cursor from a previous page (Scale and Enterprise; capped plans page by offset). A cursor page costs the same at any depth and takes precedence over offset. The list ends when has_more is false; result_cap_reached says whether your plan's depth ended it rather than the data. Never infer the end from the page size.",
        "required": false,
        "example": ""
      },
      {
        "name": "has_emails",
        "type": "boolean",
        "description": "true keeps only domains with harvested contact emails (Scale+); the total becomes an estimate. Adds 5 credits to the call.",
        "required": false,
        "example": "true"
      }
    ],
    "required": [],
    "example": "searchcode domains"
  },
  {
    "name": "shops",
    "operation": "listShops",
    "routeId": "shop_browse",
    "summary": "Browse captured e-commerce storefronts",
    "credits": 1,
    "cost": "1 credit ($0.01)",
    "minTier": "enterprise",
    "positional": [],
    "flags": [
      {
        "name": "q",
        "type": "string",
        "description": "Case-insensitive domain substring, 3–253 characters: letters, digits, hyphens, dots, or underscores; no consecutive dots, URLs, spaces, or wildcards. Omit to browse all shops. Search product titles with /shop/products instead.",
        "required": false,
        "example": "example"
      },
      {
        "name": "country",
        "type": "string",
        "description": "ISO country codes from hosting/ccTLD data; matches any listed country (CH = Switzerland, DE = Germany, PL = Poland).",
        "required": false,
        "example": "CH,DE,PL"
      },
      {
        "name": "limit",
        "type": "integer",
        "description": "Page size",
        "required": false,
        "example": "50"
      },
      {
        "name": "offset",
        "type": "integer",
        "description": "Row offset into the ordered result. Honoured at any depth (never clamped), but the cost of an offset page grows with its depth; walk deep result sets with cursor instead.",
        "required": false,
        "example": "0"
      },
      {
        "name": "cursor",
        "type": "string",
        "description": "Opaque next_cursor / previous_cursor from a previous page. A cursor page costs the same at any depth and takes precedence over offset. Read has_more and next_cursor to detect the end, never the page size.",
        "required": false,
        "example": ""
      }
    ],
    "required": [],
    "example": "searchcode shops"
  },
  {
    "name": "shop-stats",
    "operation": "shopStats",
    "routeId": "shop_stats",
    "summary": "Aggregate statistics over the shop catalog",
    "credits": 1,
    "cost": "1 credit ($0.01)",
    "minTier": "enterprise",
    "positional": [],
    "flags": [],
    "required": [],
    "example": "searchcode shop-stats"
  },
  {
    "name": "products",
    "operation": "shopProducts",
    "routeId": "shop_products",
    "summary": "Read captured product records",
    "credits": 2,
    "cost": "2 credits ($0.02)",
    "minTier": "enterprise",
    "positional": [],
    "flags": [
      {
        "name": "domain",
        "type": "string",
        "description": "One shop's registrable domain; omit to browse all",
        "required": false,
        "example": "example.com"
      },
      {
        "name": "q",
        "type": "string",
        "description": "Case-insensitive substring on the product title",
        "required": false,
        "example": "widget"
      },
      {
        "name": "vendor",
        "type": "string",
        "description": "Exact vendor (brand) string as the storefront publishes it",
        "required": false,
        "example": "Samsung"
      },
      {
        "name": "country",
        "type": "string",
        "description": "ISO country codes from hosting/ccTLD data; matches any listed country (CH = Switzerland, DE = Germany, PL = Poland).",
        "required": false,
        "example": "CH,DE,PL"
      },
      {
        "name": "limit",
        "type": "integer",
        "description": "Page size",
        "required": false,
        "example": "50"
      },
      {
        "name": "offset",
        "type": "integer",
        "description": "Row offset into the ordered result. Honoured at any depth (never clamped), but the cost of an offset page grows with its depth; walk deep result sets with cursor instead.",
        "required": false,
        "example": "0"
      },
      {
        "name": "cursor",
        "type": "string",
        "description": "Opaque next_cursor / previous_cursor from a previous page. A cursor page costs the same at any depth and takes precedence over offset. Read has_more and next_cursor to detect the end, never the page size.",
        "required": false,
        "example": ""
      }
    ],
    "required": [],
    "example": "searchcode products"
  },
  {
    "name": "shops-discover",
    "operation": "discoverShops",
    "routeId": "shop_discovery",
    "summary": "Discover storefronts with resumable paging",
    "credits": 1,
    "cost": "1 credit ($0.01)",
    "minTier": "enterprise",
    "positional": [],
    "flags": [
      {
        "name": "platform",
        "type": "string",
        "description": "Catalog platform ID: shopify, woocommerce, magento, wix, prestashop, shopware, bigcommerce, squarespace, opencart, bitrix, shoptet, ecwid, lightspeed, eccube, or bigcartel. Returns verified storefronts, including confirmed empty shops, with explicit coverage and freshness.",
        "required": true,
        "example": "wix"
      },
      {
        "name": "domain",
        "type": "string",
        "description": "Exact lower-case registrable domain; multiple tenant storefronts remain separate.",
        "required": false,
        "example": "example.com"
      },
      {
        "name": "cursor",
        "type": "string",
        "description": "Opaque next_cursor from the previous page; reuse the same filters. Pages reflect current observations, not a frozen catalog view.",
        "required": false,
        "example": ""
      },
      {
        "name": "limit",
        "type": "integer",
        "description": "Candidate window size, 1–200 (default 50). Only verified shops are returned; a page may be empty and still have next_cursor. Continue until next_cursor is null. No global total or offset.",
        "required": false,
        "example": "50"
      }
    ],
    "required": [
      "platform"
    ],
    "example": "searchcode shops-discover --platform \"wix\""
  },
  {
    "name": "catalog",
    "operation": "shopCatalog",
    "routeId": "shop_catalog_v2",
    "summary": "Read a store catalog page by page",
    "credits": 2,
    "cost": "2 credits ($0.02)",
    "minTier": "enterprise",
    "positional": [],
    "flags": [
      {
        "name": "platform",
        "type": "string",
        "description": "Exact platform from /shops/discovery.",
        "required": true,
        "example": "wix"
      },
      {
        "name": "domain",
        "type": "string",
        "description": "Exact reg_domain from /shops/discovery.",
        "required": true,
        "example": "example.com"
      },
      {
        "name": "shop_key",
        "type": "string",
        "description": "Full 64-character storefront/scope key from /shops/discovery; a domain alone is not a shop identity. Returns raw string IDs, embedded offers and nullable source timestamps. Offers can include an optional observed title for an associated item; missing titles are omitted. Optional tax_included describes the observed price basis: true includes tax, false excludes tax, absence means unknown; it is not a tax calculation. Aggregate offers retain price/high_price bounds and do not establish individual variant prices. Money amount_minor is a decimal string with explicit currency and exponent, not fixed cents.",
        "required": true,
        "example": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
      },
      {
        "name": "cursor",
        "type": "string",
        "description": "next_cursor from the previous page of the same storefront. Partial refreshes preserve older products until a complete same-scope run establishes absence.",
        "required": false,
        "example": ""
      },
      {
        "name": "limit",
        "type": "integer",
        "description": "Product-key window size, 1–200 (default 100). Inactive products are omitted; empty pages can have next_cursor. Continue until next_cursor is null to export normalized products. Legacy /shop/products remains unchanged.",
        "required": false,
        "example": "100"
      }
    ],
    "required": [
      "platform",
      "domain",
      "shop_key"
    ],
    "example": "searchcode catalog --platform \"wix\" --domain \"example.com\" --shop_key \"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\""
  },
  {
    "name": "catalog-doc",
    "operation": "shopCatalogDocument",
    "routeId": "shop_catalog_document",
    "summary": "Fetch one catalog document",
    "credits": 2,
    "cost": "2 credits ($0.02)",
    "minTier": "enterprise",
    "positional": [],
    "flags": [
      {
        "name": "platform",
        "type": "string",
        "description": "Exact platform from the verified catalog response.",
        "required": true,
        "example": "wix"
      },
      {
        "name": "domain",
        "type": "string",
        "description": "Exact reg_domain of the verified storefront.",
        "required": true,
        "example": "example.com"
      },
      {
        "name": "shop_key",
        "type": "string",
        "description": "Exact storefront/scope key; a domain alone is not a shop identity.",
        "required": true,
        "example": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
      },
      {
        "name": "product_key",
        "type": "string",
        "description": "Exact product_key of a document_v1 catalog item.",
        "required": true,
        "example": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
      },
      {
        "name": "run_id",
        "type": "string",
        "description": "Exact positive run ID as decimal text. Superseded references return 409; restart from the current catalog.",
        "required": true,
        "example": "42"
      },
      {
        "name": "document_key",
        "type": "string",
        "description": "Exact item.document.document key. Only the current completed product reference is readable; pending upload parts are not exposed.",
        "required": true,
        "example": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc"
      },
      {
        "name": "cursor",
        "type": "string",
        "description": "Signed next_cursor from the previous page; reuse all identity parameters. Null next_cursor and complete=true mean the full manifest commitment has been verified. Key rotation invalidates old cursors; restart without a cursor.",
        "required": false,
        "example": ""
      },
      {
        "name": "limit",
        "type": "integer",
        "description": "Part count 1–8, default 4. Each part is at most 256 KiB before hex encoding. Concatenate decoded data_hex bytes in ordinal order before UTF-8/JSON decoding; parts can split characters or JSON tokens. Manifest byte/part counts, run IDs, offer counts and ordinals are decimal strings. Money in the reconstructed document is already decimal minor strings with explicit currency/exponent. No automatic whole-document buffering is performed by the npm helper.",
        "required": false,
        "example": "4"
      }
    ],
    "required": [
      "platform",
      "domain",
      "shop_key",
      "product_key",
      "run_id",
      "document_key"
    ],
    "example": "searchcode catalog-doc --platform \"wix\" --domain \"example.com\" --shop_key \"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\" --product_key \"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\" --run_id \"42\" --document_key \"cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc\""
  },
  {
    "name": "places-v1-find-place",
    "operation": "placesV1FindPlace",
    "routeId": "places_v1_find_place",
    "summary": "Find a place from a name, address or phone number (Places Legacy-compatible).",
    "credits": 0.4,
    "cost": "0.4 credits ($0.004)",
    "minTier": "free",
    "positional": [],
    "flags": [
      {
        "name": "input",
        "type": "string",
        "description": "Text to search: a name, address or phone number",
        "required": true,
        "example": "Museum of Contemporary Art Australia"
      },
      {
        "name": "inputtype",
        "type": "string",
        "description": "textquery or phonenumber",
        "required": true,
        "example": "textquery"
      },
      {
        "name": "fields",
        "type": "string",
        "description": "Comma list of fields to return (Legacy field names)",
        "required": false,
        "example": "place_id,name,formatted_address,geometry"
      },
      {
        "name": "locationbias",
        "type": "string",
        "description": "Prefer results near this point, circle or rectangle",
        "required": false,
        "example": "circle:2000@-33.86,151.20"
      },
      {
        "name": "language",
        "type": "string",
        "description": "Result language code",
        "required": false,
        "example": "en"
      }
    ],
    "required": [
      "input",
      "inputtype"
    ],
    "example": "searchcode places-v1-find-place --input \"Museum of Contemporary Art Australia\" --inputtype \"textquery\""
  },
  {
    "name": "places-v1-text-search",
    "operation": "placesV1TextSearch",
    "routeId": "places_v1_text_search",
    "summary": "Search places by free-text query, up to 20 results per page (Places Legacy-compatible).",
    "credits": 0.4,
    "cost": "0.4 credits ($0.004)",
    "minTier": "free",
    "positional": [],
    "flags": [
      {
        "name": "query",
        "type": "string",
        "description": "Free-text search, e.g. 'pizza in New York'",
        "required": true,
        "example": "coffee in Vienna"
      },
      {
        "name": "location",
        "type": "string",
        "description": "Bias results around lat,lng",
        "required": false,
        "example": "48.2082,16.3738"
      },
      {
        "name": "radius",
        "type": "integer",
        "description": "Bias radius in metres",
        "required": false,
        "example": "5000"
      },
      {
        "name": "type",
        "type": "string",
        "description": "Restrict to one place type",
        "required": false,
        "example": "cafe"
      },
      {
        "name": "language",
        "type": "string",
        "description": "Result language code",
        "required": false,
        "example": "en"
      },
      {
        "name": "region",
        "type": "string",
        "description": "Region code bias (ccTLD)",
        "required": false,
        "example": "at"
      },
      {
        "name": "opennow",
        "type": "boolean",
        "description": "Only places open now",
        "required": false,
        "example": "true"
      },
      {
        "name": "pagetoken",
        "type": "string",
        "description": "next_page_token from a previous page",
        "required": false,
        "example": ""
      }
    ],
    "required": [
      "query"
    ],
    "example": "searchcode places-v1-text-search --query \"coffee in Vienna\""
  },
  {
    "name": "places-v1-nearby-search",
    "operation": "placesV1NearbySearch",
    "routeId": "places_v1_nearby_search",
    "summary": "List places near a point, filtered by keyword or type (Places Legacy-compatible).",
    "credits": 0.4,
    "cost": "0.4 credits ($0.004)",
    "minTier": "free",
    "positional": [],
    "flags": [
      {
        "name": "location",
        "type": "string",
        "description": "Centre point as lat,lng",
        "required": true,
        "example": "48.2082,16.3738"
      },
      {
        "name": "radius",
        "type": "integer",
        "description": "Search radius in metres (required unless rankby=distance)",
        "required": false,
        "example": "1500"
      },
      {
        "name": "keyword",
        "type": "string",
        "description": "Term matched against names, types and content",
        "required": false,
        "example": "vegan"
      },
      {
        "name": "type",
        "type": "string",
        "description": "Restrict to one place type",
        "required": false,
        "example": "restaurant"
      },
      {
        "name": "rankby",
        "type": "string",
        "description": "prominence or distance",
        "required": false,
        "example": "prominence"
      },
      {
        "name": "language",
        "type": "string",
        "description": "Result language code",
        "required": false,
        "example": "en"
      },
      {
        "name": "pagetoken",
        "type": "string",
        "description": "next_page_token from a previous page",
        "required": false,
        "example": ""
      }
    ],
    "required": [
      "location"
    ],
    "example": "searchcode places-v1-nearby-search --location \"48.2082,16.3738\""
  },
  {
    "name": "places-v1-details",
    "operation": "placesV1Details",
    "routeId": "places_v1_details",
    "summary": "Get full details for one place by place_id (Places Legacy-compatible).",
    "credits": 0.4,
    "cost": "0.4 credits ($0.004)",
    "minTier": "free",
    "positional": [],
    "flags": [
      {
        "name": "place_id",
        "type": "string",
        "description": "Place ID from a search result",
        "required": true,
        "example": "ChIJN1t_tDeuEmsRUsoyG83frY4"
      },
      {
        "name": "fields",
        "type": "string",
        "description": "Comma list of fields to return (Legacy field names)",
        "required": false,
        "example": "name,formatted_address,international_phone_number,website,rating"
      },
      {
        "name": "language",
        "type": "string",
        "description": "Result language code",
        "required": false,
        "example": "en"
      },
      {
        "name": "region",
        "type": "string",
        "description": "Region code for formatting",
        "required": false,
        "example": "au"
      },
      {
        "name": "sessiontoken",
        "type": "string",
        "description": "Autocomplete session token",
        "required": false,
        "example": ""
      }
    ],
    "required": [
      "place_id"
    ],
    "example": "searchcode places-v1-details --place_id \"ChIJN1t_tDeuEmsRUsoyG83frY4\""
  },
  {
    "name": "places-v1-autocomplete",
    "operation": "placesV1Autocomplete",
    "routeId": "places_v1_autocomplete",
    "summary": "Place predictions for a partial input, for search-as-you-type (Places Legacy-compatible).",
    "credits": 0.4,
    "cost": "0.4 credits ($0.004)",
    "minTier": "free",
    "positional": [],
    "flags": [
      {
        "name": "input",
        "type": "string",
        "description": "Partial text typed so far",
        "required": true,
        "example": "Stephansp"
      },
      {
        "name": "location",
        "type": "string",
        "description": "Bias predictions around lat,lng",
        "required": false,
        "example": "48.2082,16.3738"
      },
      {
        "name": "radius",
        "type": "integer",
        "description": "Bias radius in metres",
        "required": false,
        "example": "10000"
      },
      {
        "name": "types",
        "type": "string",
        "description": "Restrict prediction types",
        "required": false,
        "example": "establishment"
      },
      {
        "name": "components",
        "type": "string",
        "description": "Restrict to countries, e.g. country:at|country:de",
        "required": false,
        "example": "country:at"
      },
      {
        "name": "language",
        "type": "string",
        "description": "Result language code",
        "required": false,
        "example": "en"
      },
      {
        "name": "sessiontoken",
        "type": "string",
        "description": "Session token grouping keystrokes",
        "required": false,
        "example": ""
      }
    ],
    "required": [
      "input"
    ],
    "example": "searchcode places-v1-autocomplete --input \"Stephansp\""
  },
  {
    "name": "places-v1-query-autocomplete",
    "operation": "placesV1QueryAutocomplete",
    "routeId": "places_v1_query_autocomplete",
    "summary": "Query predictions (places and search phrases) for a partial input (Places Legacy-compatible).",
    "credits": 0.4,
    "cost": "0.4 credits ($0.004)",
    "minTier": "free",
    "positional": [],
    "flags": [
      {
        "name": "input",
        "type": "string",
        "description": "Partial text typed so far",
        "required": true,
        "example": "pizza near Wie"
      },
      {
        "name": "location",
        "type": "string",
        "description": "Bias predictions around lat,lng",
        "required": false,
        "example": "48.2082,16.3738"
      },
      {
        "name": "radius",
        "type": "integer",
        "description": "Bias radius in metres",
        "required": false,
        "example": "10000"
      },
      {
        "name": "language",
        "type": "string",
        "description": "Result language code",
        "required": false,
        "example": "en"
      }
    ],
    "required": [
      "input"
    ],
    "example": "searchcode places-v1-query-autocomplete --input \"pizza near Wie\""
  },
  {
    "name": "places-v2-search-text",
    "operation": "placesV2SearchText",
    "routeId": "places_v2_search_text",
    "summary": "Search places by free-text query (Places New-compatible searchText).",
    "credits": 0.5,
    "cost": "0.5 credits ($0.005)",
    "minTier": "free",
    "positional": [],
    "flags": [
      {
        "name": "fields",
        "type": "string",
        "description": "Field mask: comma list of fields to return, e.g. places.id,places.displayName",
        "required": true,
        "example": "places.id,places.displayName,places.formattedAddress"
      },
      {
        "name": "textQuery",
        "type": "string",
        "description": "Free-text search",
        "required": true,
        "example": "coffee in Vienna"
      },
      {
        "name": "maxResultCount",
        "type": "integer",
        "description": "1-20 results per page",
        "required": false,
        "example": "10"
      },
      {
        "name": "languageCode",
        "type": "string",
        "description": "Result language code",
        "required": false,
        "example": "en"
      },
      {
        "name": "regionCode",
        "type": "string",
        "description": "CLDR region code",
        "required": false,
        "example": "AT"
      },
      {
        "name": "includedType",
        "type": "string",
        "description": "Restrict to one place type",
        "required": false,
        "example": "cafe"
      },
      {
        "name": "openNow",
        "type": "boolean",
        "description": "Only places open now",
        "required": false,
        "example": "true"
      },
      {
        "name": "locationBias",
        "type": "object",
        "description": "Prefer results inside this circle or rectangle",
        "required": false,
        "example": "{\"circle\":{\"center\":{\"latitude\":48.2082,\"longitude\":16.3738},\"radius\":2000}}"
      },
      {
        "name": "locationRestriction",
        "type": "object",
        "description": "Only results inside this rectangle",
        "required": false,
        "example": "{\"rectangle\":{\"low\":{\"latitude\":48.1,\"longitude\":16.2},\"high\":{\"latitude\":48.3,\"longitude\":16.5}}}"
      },
      {
        "name": "pageToken",
        "type": "string",
        "description": "nextPageToken from a previous page",
        "required": false,
        "example": ""
      }
    ],
    "required": [
      "fields",
      "textQuery"
    ],
    "example": "searchcode places-v2-search-text --fields \"places.id,places.displayName,places.formattedAddress\" --textQuery \"coffee in Vienna\""
  },
  {
    "name": "places-v2-search-nearby",
    "operation": "placesV2SearchNearby",
    "routeId": "places_v2_search_nearby",
    "summary": "List places inside a circle, filtered by type (Places New-compatible searchNearby).",
    "credits": 0.5,
    "cost": "0.5 credits ($0.005)",
    "minTier": "free",
    "positional": [],
    "flags": [
      {
        "name": "fields",
        "type": "string",
        "description": "Field mask: comma list of fields to return, e.g. places.id,places.displayName",
        "required": true,
        "example": "places.id,places.displayName,places.formattedAddress"
      },
      {
        "name": "locationRestriction",
        "type": "object",
        "description": "Circle to search inside",
        "required": true,
        "example": "{\"circle\":{\"center\":{\"latitude\":48.2082,\"longitude\":16.3738},\"radius\":1000}}"
      },
      {
        "name": "includedTypes",
        "type": "array",
        "description": "Place types to include",
        "required": false,
        "example": "[\"restaurant\"]"
      },
      {
        "name": "excludedTypes",
        "type": "array",
        "description": "Place types to exclude",
        "required": false,
        "example": "[\"fast_food_restaurant\"]"
      },
      {
        "name": "maxResultCount",
        "type": "integer",
        "description": "1-20 results",
        "required": false,
        "example": "10"
      },
      {
        "name": "rankPreference",
        "type": "string",
        "description": "POPULARITY or DISTANCE",
        "required": false,
        "example": "POPULARITY"
      },
      {
        "name": "languageCode",
        "type": "string",
        "description": "Result language code",
        "required": false,
        "example": "en"
      },
      {
        "name": "regionCode",
        "type": "string",
        "description": "CLDR region code",
        "required": false,
        "example": "AT"
      }
    ],
    "required": [
      "fields",
      "locationRestriction"
    ],
    "example": "searchcode places-v2-search-nearby --fields \"places.id,places.displayName,places.formattedAddress\" --locationRestriction \"{\\\"circle\\\":{\\\"center\\\":{\\\"latitude\\\":48.2082,\\\"longitude\\\":16.3738},\\\"radius\\\":1000}}\""
  },
  {
    "name": "places-v2-autocomplete",
    "operation": "placesV2Autocomplete",
    "routeId": "places_v2_autocomplete",
    "summary": "Place and query predictions for a partial input (Places New-compatible autocomplete).",
    "credits": 0.5,
    "cost": "0.5 credits ($0.005)",
    "minTier": "free",
    "positional": [],
    "flags": [
      {
        "name": "input",
        "type": "string",
        "description": "Partial text typed so far",
        "required": true,
        "example": "Stephansp"
      },
      {
        "name": "locationBias",
        "type": "object",
        "description": "Prefer predictions inside this area",
        "required": false,
        "example": "{\"circle\":{\"center\":{\"latitude\":48.2082,\"longitude\":16.3738},\"radius\":5000}}"
      },
      {
        "name": "includedPrimaryTypes",
        "type": "array",
        "description": "Up to 5 primary types to include",
        "required": false,
        "example": "[\"restaurant\"]"
      },
      {
        "name": "includedRegionCodes",
        "type": "array",
        "description": "Up to 15 region codes to include",
        "required": false,
        "example": "[\"at\"]"
      },
      {
        "name": "languageCode",
        "type": "string",
        "description": "Result language code",
        "required": false,
        "example": "en"
      },
      {
        "name": "regionCode",
        "type": "string",
        "description": "CLDR region code",
        "required": false,
        "example": "AT"
      },
      {
        "name": "sessionToken",
        "type": "string",
        "description": "Session token grouping keystrokes",
        "required": false,
        "example": ""
      }
    ],
    "required": [
      "input"
    ],
    "example": "searchcode places-v2-autocomplete --input \"Stephansp\""
  },
  {
    "name": "places-v2-details",
    "operation": "placesV2Details",
    "routeId": "places_v2_details",
    "summary": "Get full details for one place by ID (Places New-compatible place details).",
    "credits": 0.5,
    "cost": "0.5 credits ($0.005)",
    "minTier": "free",
    "positional": [
      {
        "name": "place_id",
        "description": "Place ID from a search result",
        "required": true
      }
    ],
    "flags": [
      {
        "name": "fields",
        "type": "string",
        "description": "Field mask: comma list of fields to return, e.g. id,displayName",
        "required": true,
        "example": "id,displayName,formattedAddress,internationalPhoneNumber,websiteUri,rating"
      },
      {
        "name": "languageCode",
        "type": "string",
        "description": "Result language code",
        "required": false,
        "example": "en"
      },
      {
        "name": "regionCode",
        "type": "string",
        "description": "CLDR region code",
        "required": false,
        "example": "AT"
      },
      {
        "name": "sessionToken",
        "type": "string",
        "description": "Autocomplete session token",
        "required": false,
        "example": ""
      }
    ],
    "required": [
      "place_id",
      "fields"
    ],
    "example": "searchcode places-v2-details <ChIJN1t_tDeuEmsRUsoyG83frY4> --fields \"id,displayName,formattedAddress,internationalPhoneNumber,websiteUri,rating\""
  },
  {
    "name": "social-snapshot",
    "operation": "socialSnapshotIndex",
    "routeId": "social_snapshot",
    "summary": "The social snapshot manifest: collected date, window, per-platform accounts with item, transcript and transcript-source counts, plus TikTok keyword-search and hashtag discovery samples.",
    "credits": 1,
    "cost": "1 credit ($0.01)",
    "minTier": "enterprise",
    "positional": [],
    "flags": [],
    "required": [],
    "example": "searchcode social-snapshot"
  },
  {
    "name": "social-snapshot-account",
    "operation": "socialSnapshotAccount",
    "routeId": "social_snapshot_account",
    "summary": "One account's full social snapshot records: every item with engagement metrics and transcript text or a video source for external speech-to-text.",
    "credits": 2,
    "cost": "2 credits ($0.02)",
    "minTier": "enterprise",
    "positional": [
      {
        "name": "platform",
        "description": "Platform: tiktok, youtube, instagram or binance",
        "required": true
      },
      {
        "name": "account",
        "description": "Account handle exactly as the manifest lists it",
        "required": true
      }
    ],
    "flags": [],
    "required": [
      "platform",
      "account"
    ],
    "example": "searchcode social-snapshot-account <youtube> <@Bankless>"
  },
  {
    "name": "social-snapshot-csv",
    "operation": "socialSnapshotCsv",
    "routeId": "social_snapshot_csv",
    "summary": "Every item in the social snapshot as one CSV document (platform, account, engagement metrics, transcript, transcript source, URL).",
    "credits": 5,
    "cost": "5 credits ($0.05)",
    "minTier": "enterprise",
    "positional": [],
    "flags": [],
    "required": [],
    "example": "searchcode social-snapshot-csv"
  }
].map(Object.freeze));
