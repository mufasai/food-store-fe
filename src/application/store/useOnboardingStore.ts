import { create } from 'zustand';

interface OnboardingState {
    hasSeenOnboarding: boolean;
    completeOnboarding: () => void;
    resetOnboarding: () => void;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
    hasSeenOnboarding: false,
    completeOnboarding: () => set({ hasSeenOnboarding: true }),
    resetOnboarding: () => set({ hasSeenOnboarding: false }),
}));
