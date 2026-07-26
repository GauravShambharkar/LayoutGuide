---
name: state-management
description: Enforces hydration-safe persistent Zustand stores and persistent cross-route UI states.
---

<skill_trigger>
The agent MUST read this file when:
- Designing or modifying client-side global state stores (e.g., Zustand).
- Configuring persistent global Context Providers.
- Implementing cross-route UI states, chatbot sessions, multi-step forms, or credentials state synchronization.
</skill_trigger>

<skill_funnel>
- **Current Phase:** Phase 8: State Store Persistence
- **Next Phase:** Phase 9: Dynamic Client Response Caching
- **Next Skill Route:** `../design-pattern/skill.md`
- **Chaining Condition:** Once global Zustand stores integrate hydration-safe localStorage middlewares and preheat safely on client mounts, chain immediately to dynamic persistent caching hooks.
</skill_funnel>

<critical_guardrails>
- **Hydration-Safe Store Persistence:** Persistent Zustand stores MUST use native hydration-safe localStorage middleware. Direct reads/writes to storage must only occur after the client-side mounting phase to avoid hydration mismatch errors.
- **Cross-Route UX Persistence:** Chatbot message records, current form wizard indices, and temporary state-dependent configs MUST be stored in global Context Providers or stores synced with localStorage to prevent loss during navigation.
</critical_guardrails>

<rule_group name="zustand_standards">
- Use `persist` and `createJSONStorage` middlewares explicitly from `zustand/middleware`.
- Ensure all persistent store keys are unique and follow a naming convention: `[feature]-storage`.
</rule_group>

<strict_prohibitions>
- PROHIBIT loss of conversational dialog or active form entries during standard page transitions.
- PROHIBIT raw un-gated storage reads inside store initializers that execute during the SSR/first render frame.
- PROHIBIT high-sensitivity user credentials or secrets prefixed with `NEXT_PUBLIC_` inside local or session state caches.
</strict_prohibitions>

<reference_templates>
#### Zustand Persistent Store Template
```typescript
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface UserState {
  profile: any;
  setProfile: (profile: any) => void;
  clearProfile: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      profile: null,
      setProfile: (profile) => set({ profile }),
      clearProfile: () => set({ profile: null }),
    }),
    {
      name: 'user-profile-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
```
</reference_templates>
