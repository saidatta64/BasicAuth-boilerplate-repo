import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { SignUpSchema } from "./zod";
import { ZodError } from "zod";

export interface RegisterResponse {
  success: boolean;
  message?: string;
  user?: {
    id: number;
    username: string;
  };
  error?: string;
}

export async function registerUser(userdata: unknown): Promise<RegisterResponse> {
  try {
    const validatedData = SignUpSchema.parse(userdata);
    const { username, password } = validatedData;

    // Test database connection
    try {
      await prisma.$connect();
    } catch (dbError) {
      console.error('Database connection error:', dbError);
      return {
        success: false,
        error: 'Database connection failed. Please check your DATABASE_URL.'
      };
    }

    const existingUser = await prisma.user.findUnique({
      where: { username }
    });

    if (existingUser) {
      return {
        success: false,
        error: 'User with this username already exists'
      };
    }

    const hashedPass = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        username,
        password: hashedPass
      }
    });

    return {
      success: true,
      message: "User created successfully",
      user: {
        id: user.id,
        username: user.username
      }
    };
  } catch (error) {
    // Handle Zod validation errors
    if (error instanceof ZodError) {
      console.error('Validation error:', error.issues);
      return {
        success: false,
        error: `Validation failed: ${error.issues.map(e => e.message).join(', ')}`
      };
    }

    console.error('Registration error:', error);
    return {
      success: false,
      error: 'Internal server error'
    };
  } finally {
    await prisma.$disconnect();
  }
}