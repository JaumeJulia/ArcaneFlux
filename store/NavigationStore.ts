import {create} from "zustand";
import {RelativePathString, router} from "expo-router";

export type NavigationStore = {
    isNavigating: boolean;

    setIsNavigating: (value: boolean) => void;

    navigateTo: (
        pathname: RelativePathString,
        params?: Record<string, string>
    ) => void;

    finishNavigation: () => void;
};

export const useNavigationStore = create<NavigationStore>()((set, get) => ({
    isNavigating: false,
    setIsNavigating: (isNavigating: boolean) => set({isNavigating}),
    navigateTo: (pathname: RelativePathString, params = {}) => {
        if (get().isNavigating) return;
        set({ isNavigating: true });
        router.push({
            pathname,
            params,
        });
    },
    finishNavigation: () => {
        set({ isNavigating: false });
    },
}))