import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import {prisma} from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { signInSchema } from "./zod";
import "./types";

export const authOptions : NextAuthOptions = {
    providers:[
        CredentialsProvider({
            name:'credentials',
            credentials:{
                username:{label:'Username',type:"text"},
                password:{label:'Password',type:"password"}
            },
            async authorize(credentials) {
                try{
                    const validateCredentials = signInSchema.parse(credentials)
                    const {username,password} = validateCredentials

                    // Test database connection
                    try {
                        await prisma.$connect();
                    } catch (dbError) {
                        console.error('Database connection error in auth:', dbError);
                        return null;
                    }

                    const user = await prisma.user.findUnique({
                        where : {username}
                    })

                    if(!user){
                        console.log("User not found:", username);
                        return null
                    }

                    const isPasswordValid = await bcrypt.compare(password,user.password) 
                    if(!isPasswordValid){
                        console.log("Invalid password for user:", username);
                        return null
                    }

                    console.log("User authenticated successfully:", username);
                    return{
                        id :user.id,
                        username : user.username
                    }
                }catch(e){
                    console.error("Auth validation error",e)
                    return null
                } finally {
                    await prisma.$disconnect();
                }
            }
        })
    ],
    session : {
        strategy:'jwt',
        maxAge: 30 * 24 * 60 * 60, // 30 days
    },
    callbacks:{
        async jwt({token,user}){
            if(user){
                token.id = Number(user.id);
                token.username = user.username;
            }
            return token
        },
        async session({session,token}){
            return{
                ...session,
                user:{
                    ...session.user,
                    id : token.id,
                    username: token.username,
                }
            }
        }
    },
    pages:{
        signIn:'/auth/signin',
    },
    debug: process.env.NODE_ENV === 'development',
}