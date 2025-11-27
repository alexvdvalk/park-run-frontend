# Parkrun Frontend Setup

This is the SvelteKit frontend for the Parkrun app, using Svelte 5 and remote functions.

## Environment Variables

Create a `.env` file in the root of this directory with:

```env
DIRECTUS_SERVER=http://localhost:8055
DIRECTUS_TOKEN=C7Dr5YTZjo4ySMJF3vTa9hFgo
```

## Installation

```bash
bun install
```

## Development

```bash
bun run dev
```

The app will be available at `http://localhost:5173`

## Features Built

### Pages

1. **Homepage** (`/`) - Welcome page with feature overview
2. **Courses List** (`/courses`) - Browse all Parkrun courses
3. **Course Detail** (`/courses/[slug]`) - View individual course with event history
4. **Event Results** (`/courses/[slug]/events/[number]`) - View detailed event results and volunteers

### Components

- Card - Simple card component
- Badge - Status and category badges
- Button - Button component with variants

### Remote Functions

Located in `src/remotes/`:

- `courses.remote.ts` - Fetch courses and course by slug
- `events.remote.ts` - Fetch event details with results and volunteers

All remote functions use:
- Directus SDK for data fetching
- Valibot for input validation
- SvelteKit remote functions pattern (runs on server, called from client)

## Technology Stack

- **SvelteKit 2.x** - Framework
- **Svelte 5** - UI library with runes and snippets
- **Directus SDK** - Backend API client
- **Valibot** - Input validation
- **Tailwind CSS** - Styling
- **Lucide Svelte** - Icons
- **TypeScript** - Type safety

## Project Structure

```
src/
├── lib/
│   ├── components/ui/   # UI components
│   ├── directus/        # Directus client setup
│   └── types/           # TypeScript types
├── remotes/             # Remote functions (server-side)
│   ├── courses.remote.ts
│   └── events.remote.ts
└── routes/              # Pages
    ├── +layout.svelte   # Global layout with nav
    ├── +page.svelte     # Homepage
    └── courses/
        ├── +page.svelte          # Courses list
        └── [slug]/
            ├── +page.svelte      # Course detail
            └── events/
                └── [number]/
                    └── +page.svelte  # Event results
```

## Remote Functions

Remote functions are server-side functions that can be called from the client. They:

1. Run only on the server (secure access to env variables)
2. Return type-safe promises
3. Support validation with Valibot
4. Use SvelteKit's fetch under the hood

Example usage:

```svelte
<script>
  import { getCourses } from './remotes/courses.remote';
  
  const courses = await getCourses();
</script>

<ul>
  {#each courses as course}
    <li>{course.name}</li>
  {/each}
</ul>
```

## Next Steps

- [ ] Add user authentication
- [ ] Build user profile pages
- [ ] Add search functionality
- [ ] Implement filters for results (age category, etc.)
- [ ] Add loading states
- [ ] Add error boundaries
- [ ] Implement pagination for large result sets
- [ ] Add volunteer pages
- [ ] Build admin interface for data entry

## API

The frontend connects to Directus at `http://localhost:8055` using the Directus SDK through remote functions.

