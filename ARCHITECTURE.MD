# React Native CLI Template — Folder Structure

## Stack Summary

| Concern | Choice |
|---|---|
| Language | TypeScript |
| State | Zustand |
| Navigation | React Navigation (Stack + Bottom Tabs) |
| Data Fetching | Axios + React Query (TanStack Query) |
| UI / Styling | Tamagui |
| Auth | JWT + AsyncStorage |
| i18n | i18next + react-i18next |
| Forms | React Hook Form + Zod |
| Env Config | react-native-config |
| Testing | Jest + React Native Testing Library |

---

## Folder Structure

```
my-app/
├── android/                          # Native Android project
├── ios/                              # Native iOS project
│
├── src/
│   ├── app/                          # Navigation root
│   │   ├── navigators/
│   │   │   ├── RootNavigator.tsx     # Stack: auth vs main
│   │   │   ├── MainTabNavigator.tsx  # Bottom tabs layout
│   │   │   └── AuthNavigator.tsx     # Login / Register stack
│   │   └── App.tsx                   # Root component, providers
│   │
│   ├── assets/
│   │   ├── fonts/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── components/
│   │   ├── ui/                       # Tamagui primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Text.tsx
│   │   │   ├── Card.tsx
│   │   │   └── index.ts              # Re-exports
│   │   └── common/
│   │       ├── ErrorBoundary.tsx
│   │       ├── LoadingScreen.tsx
│   │       └── EmptyState.tsx
│   │
│   ├── config/
│   │   ├── env.ts                    # react-native-config wrapper
│   │   ├── queryClient.ts            # TanStack Query setup
│   │   ├── tamagui.config.ts         # Theme, tokens, fonts
│   │   └── i18n.ts                   # i18next initialization
│   │
│   ├── features/                     # Feature-sliced modules
│   │   ├── auth/
│   │   │   ├── api/
│   │   │   │   └── auth.api.ts       # Login, register, refresh
│   │   │   ├── hooks/
│   │   │   │   ├── useLogin.ts
│   │   │   │   └── useRegister.ts
│   │   │   ├── screens/
│   │   │   │   ├── LoginScreen.tsx
│   │   │   │   └── RegisterScreen.tsx
│   │   │   ├── store/
│   │   │   │   └── auth.store.ts     # token, user, isAuth
│   │   │   ├── schemas/
│   │   │   │   └── login.schema.ts   # Zod schema
│   │   │   └── index.ts              # Public API
│   │   │
│   │   ├── home/
│   │   │   ├── api/
│   │   │   ├── hooks/
│   │   │   ├── screens/
│   │   │   ├── components/
│   │   │   └── index.ts
│   │   │
│   │   └── profile/
│   │       ├── api/
│   │       ├── screens/
│   │       ├── store/
│   │       └── index.ts
│   │
│   ├── hooks/                        # Global shared hooks
│   │   ├── useAppState.ts
│   │   ├── useDebounce.ts
│   │   └── useNetworkStatus.ts
│   │
│   ├── lib/
│   │   ├── axios.ts                  # Instance + JWT interceptors
│   │   └── asyncStorage.ts           # Token helpers
│   │
│   ├── locales/                      # i18next translations
│   │   ├── en/
│   │   │   ├── common.json
│   │   │   └── auth.json
│   │   └── id/
│   │       ├── common.json
│   │       └── auth.json
│   │
│   ├── store/                        # Global Zustand slices
│   │   ├── app.store.ts              # Global UI state
│   │   └── index.ts
│   │
│   ├── types/
│   │   ├── navigation.types.ts       # RootStackParamList etc.
│   │   ├── api.types.ts
│   │   └── env.d.ts                  # react-native-config types
│   │
│   └── utils/
│       ├── date.ts
│       ├── format.ts
│       └── validation.ts
│
├── __tests__/                        # Jest + RNTL
│   ├── components/
│   ├── hooks/
│   └── utils/
│
├── .env.development
├── .env.staging
├── .env.production
├── babel.config.js
├── jest.config.js
├── tsconfig.json
└── tamagui.config.ts
```

---

## Architecture Notes

### Feature-sliced design
Each feature under `src/features/` is self-contained:
- `api/` — Axios calls, typed with API types
- `hooks/` — React Query wrappers (`useQuery`, `useMutation`) over the api layer
- `screens/` — Screen components consuming hooks
- `store/` — Zustand slices for client-side state
- `schemas/` — Zod schemas consumed by React Hook Form
- `index.ts` — Public API, only export what other features need

### Global shared layers
- `components/ui/` — Tamagui-based primitives, reused across all features
- `lib/axios.ts` — Single Axios instance with JWT interceptor (attaches token, handles 401 refresh)
- `lib/asyncStorage.ts` — `getToken`, `setToken`, `clearToken` helpers
- `config/` — One-time initialization for QueryClient, Tamagui, i18n, and env vars
- `types/navigation.types.ts` — Typed `RootStackParamList` and `BottomTabParamList` for end-to-end type-safe navigation

### Environment management
Three `.env.*` files at root map to react-native-config's multi-environment setup.
Add `src/types/env.d.ts` to get TypeScript autocomplete on `Config.API_URL`, `Config.APP_ENV`, etc.

### Testing
Tests live in `__tests__/` mirroring `src/` structure. Use RNTL for component tests and plain Jest for hooks and utils.