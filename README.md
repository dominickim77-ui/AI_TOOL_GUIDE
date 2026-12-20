# AI TOOL GUIDE

**AI 도구를 한곳에서 탐색하는 입문형 웹 프로젝트**

바이브 코딩을 공부하며 만든 간단한 AI 도구 안내 웹페이지입니다. JSON으로 관리하는 도구 목록을 화면에 표시하고, 카테고리와 이름 검색으로 찾아볼 수 있으며, 상세 설명을 펼쳐 읽을 수 있습니다.

**English** — A beginner-friendly static web project for exploring a small catalogue of AI tools. It demonstrates JSON data loading, JavaScript rendering, category filtering, name search and expandable descriptions without a backend or framework.

## Project at a glance / 프로젝트 개요

| Item | Details |
|---|---|
| Type | Vibe coding learning project / single-page static website |
| Technology | HTML, CSS, vanilla JavaScript, JSON |
| Catalogue | 4 tool records, 4 categories, plus an ALL filter |
| Features | Name search, category filter, expandable information |
| Storage | Local JSON file; no server-side database or API key |
| Status | Learning prototype; no verified public deployment |

The descriptions and categories below reflect the repository's original learning snapshot, not an exhaustive or up-to-date comparison of current AI products.

| Tool (stored name) | Category | Stored description |
|---|---|---|
| ChatGPT | Coding | Text, coding and research assistant |
| Gemini | Video | Text, image and video AI tool |
| Midjourney | Image | AI image generation tool |
| Elevenlabs | Audio | AI voice and audio generation tool |

## Run locally / 로컬 실행

Clone the project and start a static HTTP server from its root directory:

```bash
git clone https://github.com/dominickim77-ui/AI_TOOL_GUIDE.git
cd AI_TOOL_GUIDE
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) in your browser. On Windows, use `py -3` instead of `python3` if appropriate. Press Ctrl+C in the terminal to stop the server.

The application uses `fetch("tools.json")`, so opening the HTML directly using a `file://` URL may not load the catalogue correctly. A local HTTP server is recommended. No npm dependencies, external API keys, backend or build step are required.

## Architecture / 시스템 구조

```mermaid
flowchart LR
    A["index.html: page and controls"] --> B["script.js: fetch and render"]
    C["tools.json: 4 tool records"] -->|JSON| B
    D["style.css: grid and card styling"] --> A
    B --> E["Tool cards"]
    F["Category selection"] --> B
    G["Name search"] --> B
    E --> H["Expand / collapse details"]
```

| File | Responsibility |
|---|---|
| `index.html` | Page structure, category buttons and search field |
| `style.css` | Page layout and tool cards |
| `script.js` | Data retrieval, rendering, filtering, search and details toggle |
| `tools.json` | Catalogue source with four records |

## Data model / 데이터 모델

```mermaid
classDiagram
    class ToolRecord {
        string name
        string category
        string description
        string more
    }
    class ToolCatalogue {
        ToolRecord[] records
    }
    ToolCatalogue "1" *-- "0..*" ToolRecord : contains
```

A logical JSON structure, not a database ERD. Each tool currently has one category: `image`, `video`, `audio`, or `coding`. The ALL control is a UI filter, not a stored category.

| Field | Meaning |
|---|---|
| `name` | Display name and search key |
| `category` | Single category identifier |
| `description` | Short tool description |
| `more` | Expandable detailed description |

## UI and interaction / 화면 구성

Conceptual wireframe based on the existing HTML and CSS, not a screenshot:

```text
+--------------------------------------------------+
|                 AI TOOL GUIDE                    |
|            다양한 AI 도구의 기능을 알아보기          |
|                                                  |
|   ALL  IMAGE  VIDEO  AUDIO  CODING                |
|   [ AI 도구를 검색하세요                        ]   |
|                                                  |
|   +-------------------+  +-------------------+   |
|   | ChatGPT           |  | Gemini            |   |
|   | short description |  | short description |   |
|   | [ MORE INFO ]     |  | [ MORE INFO ]     |   |
|   +-------------------+  +-------------------+   |
|   +-------------------+  +-------------------+   |
|   | Midjourney        |  | Elevenlabs        |   |
|   | short description |  | short description |   |
|   | [ MORE INFO ]     |  | [ MORE INFO ]     |   |
|   +-------------------+  +-------------------+   |
+--------------------------------------------------+
```

```mermaid
flowchart TD
    A["Load page"] --> B["Fetch catalogue"]
    B --> C["Show all cards"]
    C --> D["Click category"]
    C --> E["Type search text"]
    D --> F["Render category match from full catalogue"]
    E --> G["Render name match from full catalogue"]
    C --> H["Click MORE INFO"]
    F --> H
    G --> H
    H --> I["Toggle detail text and button label"]
```

The project has a single page rather than a separate sitemap of multiple routes. The filter and search currently act independently; the most recent interaction replaces the previous result.

## Verification / 검증 (2026-12-20)

Checked against the original source snapshot [678425f](https://github.com/dominickim77-ui/AI_TOOL_GUIDE/commit/678425fb521ae488d15d87c6fc57695b48ced401), using Node.js 24.21.0 and a minimal simulated DOM/fetch harness.

| Check | Result |
|---|---|
| JavaScript syntax (`node --check script.js`) | Passed |
| JSON parsing, required fields, unique tool names and local resource paths | Passed (4/4 entries) |
| Initial rendering | 4/4 cards |
| Four category filters and ALL | 5/5 passed |
| Case-insensitive partial name search | Passed |
| No-match and cleared search behavior | Passed (empty list has no message) |
| MORE INFO / CLOSE toggle | Passed |
| Combined category + search | Known limitation reproduced |

The programmatic harness simulates DOM events and fetch; it is not a browser or mobile visual test. No external product feature verification was performed. The original app files were not modified during this documentation pass.

## Improvement backlog / 개선 후보

- Combine category and search using one shared filter state; trim search input.
- Correct CSS declarations (`front-family`, missing colon in `color #222`) and add responsive single-column behavior.
- Set the HTML language attribute to `ko`, add meaningful input labeling and keyboard-friendly status feedback.
- Use safe text insertion rather than interpolating catalogue text into HTML, particularly if untrusted data sources are added.
- Handle fetch failures, loading and zero-result states.
- Expand the catalogue with source URLs, last verified dates and multi-category support only after reviewing the intended scope and current official product information.
- Consider a hosted static demo, browser regression tests and a tagged release after fixes and review.

## Project scope / 범위

This repository preserves the early learning implementation. It is not a comprehensive AI marketplace, a tool endorsement or a continuously maintained pricing/features directory. Product names are used to identify the tools; no external brand assets or commercial affiliation are implied. No project-wide reuse license is asserted here.
