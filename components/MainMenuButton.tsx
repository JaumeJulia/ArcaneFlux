import {ImageSourcePropType, Pressable, Text, View} from "react-native";
import {ImageBackground} from "react-native";
import Animated from "react-native-reanimated";

export default function MainMenuButton({title, imageSource, onPress}: {title: string, imageSource: ImageSourcePropType, onPress: () => void}) {
    return (
        <Pressable 
            onPress={onPress}
            className={"w-40 h-40 m-2 overflow-hidden rounded-2xl active:opacity-70"}
        >
            <ImageBackground 
                source={imageSource} 
                className={"flex-1 justify-center items-center"}
            >
                <View className={"absolute inset-0 bg-background-card"} />
                <Animated.Text 
                    className={"text-text-primary text-lg font-bold text-center px-2 shadow-sm"}
                    sharedTransitionTag={`title-${title}`}
                >
                    {title}
                </Animated.Text>
            </ImageBackground>
        </Pressable>
    )
}