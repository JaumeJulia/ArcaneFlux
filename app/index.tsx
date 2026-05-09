import { Text, View } from "react-native";
import MainMenuButton from "@/components/MainMenuButton";
import {router} from "expo-router";
import {GameMode, GameModeInfo} from "@/constants/GameModeEnum";

export default function index() {
    
  return (
    <View className="flex-1 bg-background-primary justify-center items-center p-4">
        <Text className={"title text-xl text-text-primary m-2"}>Choose your game mode</Text>
        <View className="flex-row flex-wrap justify-center">
            {Object.values(GameMode).map((gameMode: GameModeInfo) => (
                <MainMenuButton
                    key={gameMode.id}
                    title={gameMode.title}
                    imageSource={gameMode.image}
                    onPress={() => router.push({
                        pathname: "/details",
                        params: {mode: gameMode.id}
                    })}
                />
            ))}
        </View>
    </View>
  );
}
