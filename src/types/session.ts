export type SessionUser = {
    id: string;
    email: string;
    fullName: string | null;
    avatarUrl: string | null;
    role: string | null;
}

export type LoginResult = | { ok: true; user: SessionUser } | { ok: false; error: string}