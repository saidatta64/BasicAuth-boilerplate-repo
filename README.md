# Task Manager App

A modern task management application built with Next.js, NextAuth.js, Prisma, and PostgreSQL.

## Features

- 🔐 **Authentication**: Secure user registration and login with NextAuth.js
- 📝 **Task Management**: Create, organize, and track your tasks
- 🎨 **Modern UI**: Beautiful and responsive design with Tailwind CSS
- 🚀 **Fast**: Built with Next.js 15 and React 19
- 🔒 **Secure**: Password hashing with bcryptjs
- 📊 **Database**: PostgreSQL with Prisma ORM

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-manager-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory with the following variables:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/task_manager_db"
   
   # NextAuth
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   
   # Development
   NODE_ENV="development"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npx prisma generate
   
   # Run database migrations
   npx prisma db push
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Authentication Flow

### Registration
- Users can create accounts with username and password
- Passwords are securely hashed using bcryptjs
- Username validation ensures uniqueness

### Sign In
- Users can sign in with their username and password
- Session management with JWT tokens
- Automatic redirection to dashboard after successful login

### Protected Routes
- Dashboard is protected and requires authentication
- Unauthenticated users are redirected to sign-in page
- Session persistence across browser sessions

## Project Structure

```
task-manager-app/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── auth/          # NextAuth API routes
│   │   └── register/      # User registration API
│   ├── auth/              # Authentication pages
│   │   ├── signin/        # Sign in page
│   │   └── signup/        # Sign up page
│   ├── dashboard/         # Protected dashboard
│   └── layout.tsx         # Root layout with SessionProvider
├── lib/                   # Utility libraries
│   ├── auth.ts           # NextAuth configuration
│   ├── prisma.ts         # Prisma client
│   ├── register.ts       # User registration logic
│   ├── types.ts          # TypeScript type definitions
│   └── zod.ts            # Validation schemas
├── database/             # Database configuration
│   └── prisma/          # Prisma schema and migrations
└── middleware.ts         # NextAuth middleware for route protection
```

## Technologies Used

- **Frontend**: Next.js 15, React 19, Tailwind CSS
- **Authentication**: NextAuth.js 4
- **Database**: PostgreSQL with Prisma ORM
- **Validation**: Zod
- **Password Hashing**: bcryptjs
- **TypeScript**: Full type safety

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Database Commands

- `npx prisma generate` - Generate Prisma client
- `npx prisma db push` - Push schema changes to database
- `npx prisma studio` - Open Prisma Studio for database management

## Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT session management
- ✅ Protected routes with middleware
- ✅ Input validation with Zod
- ✅ SQL injection prevention with Prisma
- ✅ CSRF protection with NextAuth.js

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
