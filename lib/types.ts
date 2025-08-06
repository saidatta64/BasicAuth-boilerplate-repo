export enum TaskTags {
    Work,
    Personal,
    Urgent,
    Regular
}

export enum TaskPrority {
    High,
    Modarate,
    Low
}

// Extend the default NextAuth types
declare module "next-auth" {
  interface User {
    id: number;
    username: string;
  }
  
  interface Session {
    user: {
      id: number;
      username: string;
      email?: string;
    }
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: number;
    username: string;
  }
}