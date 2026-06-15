import { createAuthClient } from "better-auth/react";
import { usernameClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  plugins: [usernameClient()],
});

// Override useSession to bypass login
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

authClient.useSession = () => {
  return {
    data: {
      session: { id: "mock-session", userId: mockUser.id, createdAt: new Date(), updatedAt: new Date(), expiresAt: new Date(), ipAddress: "127.0.0.1", userAgent: "" },
      user: mockUser
    },
    isPending: false,
    error: null,
    refetch: async () => {},
  } as any;
};
