# AGENTS.md

## Cursor Cloud specific instructions

This is a React Native / Expo quiz app ("Living in Germany") for the German citizenship test. It targets iOS, Android, and Web via Expo SDK 53.

### Key commands

| Task | Command |
|------|---------|
| Install deps | `yarn install` |
| Lint | `yarn lint` |
| TypeScript check | `npx tsc --noEmit` |
| Start (all platforms) | `yarn start` |
| Start (web only) | `yarn web` |

### Supabase backend

The app requires a Supabase backend with a `Questions` table. Two options:

1. **Hosted Supabase** – set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` in `.env`.
2. **Local Supabase** – requires Docker. Start Docker (`sudo dockerd &`), then `npx supabase start`. The local API URL is `http://127.0.0.1:54321` and the anon key is printed on startup. You must create and seed the `Questions` table (columns: `question_number SERIAL PK`, `question TEXT`, `options TEXT`, `answer TEXT`, `image TEXT`, `state TEXT`) with RLS enabled and a `SELECT` policy for `anon`.

### Gotchas

- The `options` column must be **TEXT** (not JSONB) when using local Supabase, because the app code calls `JSON.parse()` on the value. PostgREST returns JSONB already parsed, which breaks `JSON.parse`.
- `index.ts` at the repo root references `./App` which doesn't exist (leftover from Expo template). This causes a single `tsc` error; it does not affect the running app since `package.json` sets `"main": "expo-router/entry"`.
- Web dependencies (`react-dom`, `react-native-web`) are not in `package.json` by default. Run `npx expo install react-dom react-native-web` before using `yarn web`.
- Docker in Cloud Agent VMs needs `fuse-overlayfs` storage driver and `iptables-legacy`. See setup notes if Docker is not pre-configured.
