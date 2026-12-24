import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type User = { name: string; role: "requester" | "agent" };
export type Api = { me(): Promise<User>; logout(): Promise<void> };
type Session = { user: User | null; checking: boolean; logout: () => Promise<void> };

const SessionContext = createContext<Session>({ user: null, checking: true, logout: async () => {} });
export const useSession = () => useContext(SessionContext);

export function SessionProvider({ api, children }: { api: Api; children: ReactNode }) {
return <>{children}</>;
}

export function Protected({ role, children }: { role?: User["role"]; children: ReactNode }) {
return null;
}
