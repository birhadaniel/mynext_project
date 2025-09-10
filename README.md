# Social Media App Starter

A full-stack social media application built with Next.js 14, TypeScript, Tailwind CSS, Prisma ORM, and PostgreSQL.

## 🚀 Features

- **User Authentication**: Register, login, logout, and password reset
- **Posts**: Create, read, update, and delete posts with images
- **Comments**: Add comments to posts
- **Likes**: Like and unlike posts
- **User Profiles**: View user profiles with posts and follow counts
- **Follow System**: Follow and unfollow other users
- **Search**: Search for users and posts
- **Responsive Design**: Mobile-first responsive UI
- **Real-time Updates**: Real-time notifications and feed updates

## 🏗️ Architecture

### Frontend Team (FE1 & FE2)
- **Pages**: All Next.js pages and layouts
- **UI Components**: Reusable UI components (Button, Input, Avatar, Modal)
- **Feature Components**: Feed, profile, and post-specific components
- **Styles**: Tailwind CSS and global styles

### Backend Team (BE1 & BE2)
- **API Routes**: All API endpoints for authentication, posts, comments, etc.
- **Database Schema**: Prisma schema with User, Post, Comment, and Follow models
- **Server Utilities**: Authentication helpers, upload utilities, validators

## 📁 Project Structure

```
social-media-app/
│
├── prisma/
│ ├── schema.prisma          # Database schema
│ └── migrations/            # Auto-generated migrations
│
├── src/
│ ├── app/                   # Next.js App Router
│ │ ├── (auth)/             # Authentication pages
│ │ ├── (feed)/             # Feed pages
│ │ ├── (profile)/          # Profile pages
│ │ ├── post/               # Individual post pages
│ │ ├── api/                # API routes
│ │ ├── layout.tsx          # Root layout
│ │ └── page.tsx            # Home page
│ │
│ ├── components/           # React components
│ │ ├── ui/                 # Reusable UI components
│ │ ├── feed/               # Feed-related components
│ │ ├── profile/            # Profile components
│ │ └── posts/              # Post components
│ │
│ ├── lib/                  # Utilities and helpers
│ │ ├── prisma.ts           # Prisma client
│ │ ├── auth.ts             # Authentication utilities
│ │ ├── upload.ts           # File upload helpers
│ │ ├── validators.ts       # Input validation
│ │ └── utils.ts            # General utilities
│ │
│ ├── hooks/                # Custom React hooks
│ │ ├── useAuth.ts          # Authentication hook
│ │ ├── useFeed.ts          # Feed management hook
│ │ └── useNotifications.ts # Notifications hook
│ │
│ ├── styles/               # Global styles
│ │ └── globals.css         # Tailwind and custom CSS
│ │
│ └── types/                # TypeScript type definitions
│   ├── user.ts             # User-related types
│   ├── post.ts             # Post-related types
│   └── index.d.ts          # Global types
│
├── public/                 # Static assets
│ ├── logo.svg              # App logo
│ └── default-avatar.png    # Default user avatar
│
├── .env.example            # Environment variables template
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: JWT tokens (placeholder implementation)
- **Styling**: Tailwind CSS with custom components
- **State Management**: React hooks and context
- **Form Handling**: React forms with validation
- **File Upload**: Placeholder implementation (ready for S3/Cloudinary)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd social-media-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your database credentials and other settings:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/social_media_app"
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Posts
- `GET /api/posts` - Get all posts (with pagination)
- `POST /api/posts` - Create a new post
- `GET /api/posts/[id]` - Get a specific post
- `PUT /api/posts/[id]` - Update a post
- `DELETE /api/posts/[id]` - Delete a post
- `POST /api/posts/like` - Like/unlike a post

### Comments
- `GET /api/comments` - Get comments for a post
- `POST /api/comments` - Create a new comment
- `PUT /api/comments/[id]` - Update a comment
- `DELETE /api/comments/[id]` - Delete a comment

### Follow System
- `POST /api/follow/follow` - Follow a user
- `POST /api/follow/unfollow` - Unfollow a user

### Search
- `GET /api/search` - Search for users and posts

## 🎨 Customization

### Styling
- Modify `src/styles/globals.css` for global styles
- Update Tailwind configuration in `tailwind.config.ts`
- Customize component styles in individual component files

### Database Schema
- Edit `prisma/schema.prisma` to modify the database structure
- Run `npx prisma db push` to apply changes

### API Routes
- Add new API routes in `src/app/api/`
- Follow the existing pattern for consistency

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npx prisma studio` - Open Prisma Studio for database management

### Code Organization

- **Frontend Team**: Focus on `src/app/`, `src/components/`, and `src/styles/`
- **Backend Team**: Focus on `src/app/api/`, `src/lib/`, and `prisma/`

### Best Practices

- Use TypeScript for all new code
- Follow the existing component patterns
- Add proper error handling and loading states
- Write meaningful commit messages
- Test your changes thoroughly

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically on push

### Other Platforms

- **Railway**: Great for full-stack apps with PostgreSQL
- **Netlify**: Good for frontend, requires separate backend
- **AWS**: Full control but more complex setup

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Join our community discussions

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Prisma team for the excellent ORM
- Tailwind CSS for the utility-first CSS framework
- The React community for inspiration and best practices

---

**Happy coding! 🎉**
