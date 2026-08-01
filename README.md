# ArchLab Flashcards

> Master Data Engineering & AI Concepts Through Visual Flashcards

ArchLab Flashcards is an open-source educational platform that helps engineers learn, revise, and master Data Engineering, Data Architecture, Analytics Engineering, and AI concepts through concise, visual, and practical flashcards.

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Installation

```bash
cd archlab-flashcards
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

The static export will be generated in the `out/` directory.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router (pages & layouts)
├── components/
│   ├── ui/                 # Reusable UI atoms (Button, Badge, Card, etc.)
│   ├── layout/             # Layout components (Header, Footer, etc.)
│   ├── flashcard/          # Flashcard-specific components
│   └── home/               # Home page section components
├── content/
│   └── flashcards/         # MDX flashcard content (organized by category)
├── config/                 # App configuration (site, navigation, categories)
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities (content loader, search, helpers)
└── types/                  # TypeScript type definitions
```

## 🛠 Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Content:** MDX with frontmatter
- **Icons:** Lucide React
- **Deployment:** Static export (Vercel / GitHub Pages)

## 📚 Adding Flashcards

Create a new `.mdx` file in `src/content/flashcards/[category]/`:

```mdx
---
title: "Your Flashcard Title"
difficulty: "beginner"
tags: ["tag1", "tag2"]
definition: "A clear, concise definition."
---

## Why It Matters

Explain the real-world relevance.

## Key Takeaways

- Takeaway 1
- Takeaway 2
- Takeaway 3

## Interview Question

**Q:** A relevant interview question?

**A:** A model answer.
```

## 🤝 Contributing

We welcome contributions! See [PRODUCT_VISION.md](../PRODUCT_VISION.md) for the full product vision and contribution guidelines.

## 📜 License

MIT License
