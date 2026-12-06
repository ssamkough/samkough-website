import type { Config } from "@netlify/functions";
import {
  isValidSession,
  privateHeaders,
} from "../lib/session.mts";
import { getNote, isNoteDate, listNotes } from "../lib/private-notes.mts";

const PREFIX = "/api/private/notes";

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...privateHeaders },
  });

export default async (req: Request) => {
  if (!isValidSession(req.headers.get("cookie"), process.env.PRIVATE_SESSION_SECRET)) {
    return json({ error: "Not signed in." }, 401);
  }
  if (req.method !== "GET") return json({ error: "Method not allowed." }, 405);

  const { pathname } = new URL(req.url);

  if (pathname === PREFIX || pathname === `${PREFIX}/`) {
    return json({ notes: listNotes() }, 200);
  }

  let date: string;
  try {
    date = decodeURIComponent(pathname.slice(PREFIX.length + 1)).replace(/\/$/, "");
  } catch {
    return json({ error: "Not found." }, 404);
  }
  if (!isNoteDate(date)) return json({ error: "Not found." }, 404);

  const note = getNote(date);
  if (!note) return json({ error: "Not found." }, 404);

  return json(note, 200);
};

export const config: Config = {
  path: ["/api/private/notes", "/api/private/notes/*"],
};
