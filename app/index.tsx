import { Text, View } from "react-native";
import MainMenuButton from "@/components/MainMenuButton";
import {router} from "expo-router";
import {GameMode, GameModeInfo} from "@/constants/GameModeEnum";
import {useAppNavigation} from "@/hooks/useAppNavigation";

export default function index() {
    const {navigateTo} = useAppNavigation();
  return (
      <View className="flex-1 bg-background-primary">
          <View className="items-center mt-24">
              <Text className="title text-xl text-text-primary m-2">
                  Choose your game mode
              </Text>
          </View>
          <View className="flex-1 justify-center items-center px-4">
              <View className="flex-row flex-wrap justify-center">
                  {Object.values(GameMode).map((gameMode: GameModeInfo) => (
                      <MainMenuButton
                          key={gameMode.id}
                          title={gameMode.title}
                          imageSource={gameMode.image}
                          onPress={() => navigateTo("/details",{ mode: gameMode.id })}
                      />
                  ))}
              </View>
          </View>
      </View>
  );
}
