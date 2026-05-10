import "../global.css"
import {Stack, usePathname} from "expo-router";
import { colors } from "../theme/colors"
import {useNavigationStore} from "@/store/NavigationStore";
import {useEffect} from "react";
export default function RootLayout() {
    
    {/*Navigation listener*/}
    const pathname = usePathname();
    const finishNavigation = useNavigationStore((state) => state.finishNavigation);
    useEffect(() => {
        setTimeout(finishNavigation, 300);
        // finishNavigation();
    }, [pathname]);
    {/*End*/}
    
    return (
        <Stack screenOptions={{
            contentStyle: {
                backgroundColor: colors.background.primary,
            },
        }}>
            <Stack.Screen name={"index"} options={{ headerShown: false }}/>
            <Stack.Screen name={"details"} options={{
                headerTitle: "",
                headerTintColor: colors.accent.primary,
                headerStyle: {
                    backgroundColor: colors.background.primary,
                },
                headerShadowVisible: false,
                
                animation: 'fade',
            }} />
        </Stack>
    );
}
