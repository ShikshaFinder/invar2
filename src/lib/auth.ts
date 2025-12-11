// lib/auth.ts
import NextAuth from "next-auth";
import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "./prisma";
import { compare } from "bcryptjs";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });

        if (!user?.passwordHash) return null;

        const ok = await compare(credentials.password, user.passwordHash);
        if (!ok) return null;

        return {
          id: user.id,
          name: user.name ?? "User",
          email: user.email,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger }) {
      // When user logs in for the first time, attach role and ids
      if (user?.email) {
        const dbUser = await prisma.user.findUnique({
          where: { email: user.email },
          include: {
            restaurants: { take: 1 },
            csrPartner: true,
          },
        });

        if (dbUser) {
          token.id = dbUser.id;
          token.role = dbUser.role;
          token.restaurantId = dbUser.restaurants[0]?.id;
          token.csrPartnerId = dbUser.csrPartnerId;
        }
      }

      // Update token when session is updated (e.g., after restaurant setup)
      if (trigger === "update" && token.id) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id as string },
          include: {
            restaurants: { take: 1 },
            csrPartner: true,
          },
        });

        if (dbUser) {
          token.role = dbUser.role;
          token.restaurantId = dbUser.restaurants[0]?.id;
          token.csrPartnerId = dbUser.csrPartnerId;
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role;
        session.user.restaurantId = token.restaurantId;
        session.user.csrPartnerId = token.csrPartnerId;
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      // If the url is a relative path (starts with /), prefix with baseUrl
      if (url.startsWith("/")) {
        return `${baseUrl}${url}`;
      }
      // If url is the base url or same origin, allow redirect
      if (url.startsWith(baseUrl)) {
        return url;
      }
      // For OAuth callbacks, redirect to a special handler
      return `${baseUrl}/api/auth/redirect`;
    },
  },
  events: {
    // Restaurant creation moved to dedicated profile setup flow
    // Users will complete restaurant details after signup
  },
  pages: {
    signIn: "/signin", // your own login page
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export const auth = NextAuth(authOptions);
