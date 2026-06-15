import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { username } from "better-auth/plugins";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "mysql",
    schema: {
      user: schema.users,
      // We will define these in schema.ts next:
      session: schema.session,
      account: schema.account,
      verification: schema.verification,
    },
  }),
  user: {
    fields: {
      name: "nama",
    },
    additionalFields: {
      nip: { type: "string" },
      jabatan: { type: "string" },
      seksi: { type: "string" },
      pangkatGolongan: { type: "string" },
      unitKerja: { type: "string" },
      tandaTangan: { type: "string" },
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    },
  },
  plugins: [
    username()
  ]
});

// Override getSession to bypass backend login
const mockUser = {
  id: "4d989f66-8809-40e1-b51f-56bb425c04b4",
  name: "Firdaus Nanda",
  email: "firdaus@example.com",
  emailVerified: true,
  createdAt: new Date(),
  updatedAt: new Date(),
  username: "firdaus",
  nip: "199503122020121001",
  jabatan: "Pranata Komputer",
  seksi: "Seksi Pengolahan Data",
  pangkatGolongan: "Penata Tk. I / III/d",
  unitKerja: "CDK Wilayah Trenggalek",
  tandaTangan: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&q=80&w=200",
  image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
};

auth.api.getSession = async () => {
  return {
    session: { id: "mock-session", userId: mockUser.id, createdAt: new Date(), updatedAt: new Date(), expiresAt: new Date(), ipAddress: "127.0.0.1", userAgent: "" },
    user: mockUser
  } as any;
};

export type Auth = typeof auth;
