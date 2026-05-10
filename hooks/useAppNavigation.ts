import {NavigationStore, useNavigationStore} from "@/store/NavigationStore";

export function useAppNavigation() {
    const isNavigating: boolean = useNavigationStore((state: NavigationStore): boolean => state.isNavigating);
    const navigateTo = useNavigationStore((state) => state.navigateTo);

    return {
        isNavigating,
        navigateTo
    };
}