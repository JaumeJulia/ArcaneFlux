import { useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";
import {GameMode, GameModeInfo, GameModeKey} from "@/constants/GameModeEnum";

export default function Details () {
    const { mode } = useLocalSearchParams<{ mode: GameModeKey }>();
    const gameModeInfo: GameModeInfo = GameMode[mode];
    
    return (
        <ScrollView
            className="flex-1 bg-background-primary"
            contentContainerStyle={{ paddingBottom: 120 }}
        >
            {/* 1. Imagen de encabezado con entrada suave */}
            <Animated.View entering={FadeIn.duration(500)}>
                <Animated.Image
                    source={gameModeInfo.image}
                    className="w-full h-64 opacity-60"
                />
            </Animated.View>

            {/* 2. El TITULO que "vuela" desde la pantalla anterior */}
            <View className="absolute top-48 w-full items-center">
                <Animated.Text
                    sharedTransitionTag={`title-${gameModeInfo.title}`}
                    className="text-text-primary text-4xl font-bold"
                >
                    {gameModeInfo.title}
                </Animated.Text>
            </View>

            {/* 3. Descripción con Fade In desde abajo */}
            <Animated.View
                entering={FadeInDown.delay(400).duration(600)}
                className="p-6"
            >
                <Animated.Text className={"text-text-secondary text-lg"}>
                    {gameModeInfo.description}
                </Animated.Text>
            </Animated.View>

            {/* 4. Reglas con Fade In desde abajo */}
            <Animated.View
                entering={FadeInDown.delay(600).duration(600)}
                className="px-6 mt-4"
            >
                {gameModeInfo.rules.map((rule, index) => (
                    <View
                        key={index}
                        className="flex-row items-start mb-3"
                    >
                        <View className="w-2 h-2 bg-accent-secondary rounded-full mt-2 mr-3" />

                        <Animated.Text className="flex-1 text-text-secondary text-base">
                            {rule}
                        </Animated.Text>
                    </View>
                ))}
            </Animated.View>

            {/* 5. Botón de inicio con delay más largo */}
            <Animated.View
                entering={FadeInDown.delay(800).duration(500)}
                className="absolute bottom-10 w-full px-10"
            >
                <View className="bg-accent-primary p-4 rounded-full">
                    <Animated.Text className="text-text-primary text-center font-bold">START GAME</Animated.Text>
                </View>
            </Animated.View>
        </ScrollView>
    );
}