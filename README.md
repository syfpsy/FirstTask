# TeacherHub - Community Forum for K-12 Educators

A forum-first web application designed specifically for individual K-12 teachers to connect, share resources, discuss teaching strategies, and stay updated on education news.

![Forums](https://img.shields.io/badge/Forums-Primary%20Feature-blue)
![Mobile First](https://img.shields.io/badge/Design-Mobile%20First-green)
![Teachers Only](https://img.shields.io/badge/Users-Individual%20Teachers-purple)

## ✨ Features

### 🎯 Core Features

**Forums (Primary Feature)**
- Browse boards by category (Classroom Practice, Technology, Professional Development)
- Create threads with rich content
- Reply to discussions (flat or nested structure)
- Reactions (likes/upvotes)
- Search and filter by board/tags
- Featured boards carousel
- Trending threads banner

**News**
- Curated education news
- Browse by topic (AI, Classroom Management, Policy, etc.)
- Featured news carousel
- Comment on news items

**Articles**
- Long-form posts from experienced educators
- Featured articles section
- Comment threads on articles

**Files**
- Resource library with downloadable materials
- Search and filter by type/board
- Upload PDFs, docs, images
- Download tracking

**User Profiles**
- Teacher-specific signup (grade band, subjects)
- Profile customization
- Activity stats
- Optional verification badge

**Admin Panel**
- Content moderation queue
- Manage featured items (rolling banners)
- Teacher verification requests
- User management

### 🎨 UI/UX Highlights

- **Rolling Banners**: Horizontally scrolling carousels for featured boards, trending threads, and news topics
- **Mobile-First Design**: Touch-friendly, swipeable banners with snap-scroll
- **Accessibility**: Full keyboard navigation, ARIA labels, reduced motion support
- **Clean & Modern**: Teacher-friendly design with calm colors and readable typography

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (Auth + Postgres + Storage)
- **Hosting**: Vercel
- **Key Libraries**:
  - `date-fns` for date formatting
  - `lucide-react` for icons
  - `react-intersection-observer` for lazy loading

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account (free tier works)
- Vercel account (for deployment)

## 🚀 Setup Instructions

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd FirstTask
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** in your Supabase dashboard
3. Run the schema file:
   ```bash
   # Copy the contents of supabase/schema.sql
   # Paste and execute in Supabase SQL Editor
   ```
4. Run the seed data:
   ```bash
   # Copy the contents of supabase/seed.sql
   # Paste and execute in Supabase SQL Editor
   ```
5. Get your API credentials:
   - Go to **Settings** > **API**
   - Copy `Project URL` and `anon public` key

### 3. Configure Environment Variables

Create `.env.local` in the root directory:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 🗄 Database Schema

The application uses the following main tables:

- `profiles` - Teacher user profiles (extends Supabase auth.users)
- `categories` - Forum board categories
- `boards` - Individual forum boards
- `threads` - Discussion threads
- `posts` - Replies to threads
- `reactions` - Likes/upvotes on threads and posts
- `tags` - Tags for organizing content
- `news_items` - News articles
- `articles` - Long-form posts
- `files` - Resource library items
- `reports` - Content moderation queue
- `featured_items` - Controls rolling banner content

See `supabase/schema.sql` for complete schema with RLS policies.

## 📱 Key Pages

| Route | Description |
|-------|-------------|
| `/forums` | Main landing page with featured boards and trending threads |
| `/forums/board/[slug]` | Board detail with thread list |
| `/forums/thread/[slug]` | Thread detail with replies |
| `/news` | News page with topic filters and featured news |
| `/articles` | Featured articles from educators |
| `/files` | Resource library with search/filter |
| `/profile` | User profile and settings |
| `/login` | Login page |
| `/signup` | Teacher-specific signup |
| `/admin` | Admin moderation panel (role-gated) |

## 🎨 Rolling Banner Component

The `RollingBanner` component is reusable for any carousel needs:

```tsx
import RollingBanner from '@/components/RollingBanner';
import BoardCard from '@/components/BoardCard';

<RollingBanner
  title="Featured Boards"
  autoAdvanceDelay={6000}
>
  {boards.map(board => (
    <BoardCard key={board.id} board={board} />
  ))}
</RollingBanner>
```

Features:
- Mobile swipe gestures
- Desktop arrow controls
- Auto-advance (pauses on hover/focus)
- Respects `prefers-reduced-motion`
- Fully accessible

## 👥 User Roles

- **User**: Default role, can post and reply
- **Moderator**: Can moderate content, manage threads
- **Admin**: Full access including user management and featured items

## 🔐 Authentication Flow

1. Teachers sign up with email/password
2. Required fields: display name, grade band, subjects
3. Optional: country/state, verification request
4. Admins can approve verification badges
5. Row Level Security (RLS) enforces permissions

## 📦 Deployment to Vercel

1. Push your code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

Vercel will auto-deploy on every push to main branch.

## 🎯 Product Decisions

### NON-NEGOTIABLE RULES (as per requirements)

✅ **Individual teachers only** - No school/district/org signups
✅ **Forums are #1 feature** - Everything else is supplementary
✅ **Mobile-first** - Touch-friendly, swipeable UI
✅ **Rolling banners** - Featured boards, trending threads, news topics
✅ **Public browsing** - Read-only access without login

### Design Philosophy

- **80/20 approach**: Ship fast, essential features only
- **No over-engineering**: Simple, direct solutions
- **Teacher-friendly**: Calm design, no corporate feel
- **Accessibility first**: WCAG compliant, keyboard nav, screen reader friendly

## 🔧 Customization

### Adding a New Board

1. Insert into `boards` table via Supabase dashboard
2. Associate with a `category_id`
3. Optionally add to `featured_items` for carousel

### Changing Banner Items

Update `featured_items` table:
```sql
INSERT INTO featured_items (feature_type, item_id, sort_order, is_active)
VALUES ('board', 'your-board-id', 1, true);
```

### Modifying Teacher Signup Fields

Edit `app/signup/page.tsx` and update `profiles` table schema if needed.

## 🐛 Troubleshooting

**Issue**: "Authentication not yet implemented" error
- **Fix**: Implement Supabase auth in `lib/supabase/` and wire up login/signup forms

**Issue**: Carousel not scrolling on mobile
- **Fix**: Ensure touch events are not prevented by parent elements

**Issue**: Featured items not showing
- **Fix**: Check `is_active = true` in `featured_items` table

## 📄 License

MIT License - feel free to use for your own teacher community!

## 🙏 Acknowledgments

- Inspired by modern forum platforms
- Built for the amazing teacher community
- Visual reference: [educators-connect-d1eb7820.base44.app](https://educators-connect-d1eb7820.base44.app/)

---

**Built with ❤️ for K-12 educators**
