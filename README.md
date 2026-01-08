# lilyinit-lab

> My lab for exploring better human-AI interaction patterns.

**Live Site**: [lilyinit.netlify.app](https://lilyinit.netlify.app)

## About

This is my experimental space where I prototype ideas from my Medium articles about AI UX design. Each experiment explores a specific pattern for making AI more transparent, trustworthy, and user-friendly.

**Why this exists:**

- Turn concepts into working demos
- Show, don't just tell
- Learn by building
- Share what I discover

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Netlify
- **AI**: OpenAI API (optional)

## Project Structure

This project uses **colocation** - components live next to the pages that use them:

```
src/
├── app/
│   ├── page.tsx                        # Home
│   ├── _components/                    # Home-specific components
│   │
│   └── experiments/
│       ├── page.tsx                    # Experiments list
│       ├── _components/                # Shared across experiments
│       │
│       └── thinking-steps/
│           ├── page.tsx                # Experiment page
│           └── _components/            # This experiment only
│
└── components/                         # App-wide shared components
    ├── Nav.tsx
    └── Footer.tsx
```

**Why colocation?**

- Easy to find related files
- Safe to delete entire features
- Clear component ownership
- Modern Next.js pattern

## Philosophy

> "The best way to understand something is to build it."

This lab is about:

- **Learning in public** - Share the journey, not just results
- **Prototype fast** - Done is better than perfect
- **Stay curious** - Try new patterns, even if they fail
- **Build trust** - Make AI more transparent, not just smarter

## Connect

- **Medium**: [@lilyinit](https://medium.com/@lilyinit)
- **LinkedIn**: [/in/lilyinit](https://linkedin.com/in/lily-go-dev)
- **GitHub**: [lilyinit](https://github.com/lilyinit)
- **Email**: iamlilyinit@gmail.com

## License

MIT - Feel free to learn from and remix this code.

---

**Built with curiosity.** 🔬  
_From concepts → code → better AI experiences._
