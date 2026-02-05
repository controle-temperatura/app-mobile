import { useAuth } from "@/hooks/use-auth";
import { useUser } from "@/hooks/use-user";
import { Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SvgUri } from "react-native-svg";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";
import { IconSymbol } from "../ui/icon-symbol";
import { Image } from "expo-image";
import { MaterialIcons } from "@expo/vector-icons";

export function Header() {
    const { user } = useUser();
    const { logout } = useAuth();
    const insets = useSafeAreaInsets();

    return (
        <ThemedView
            className="flex-row items-center justify-between px-4 pb-3 border-b border-border bg-background"
            style={{ paddingTop: insets.top + 12 }}
        >
            <ThemedView className="flex-row items-center gap-3">
                <ThemedView className="h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-muted">
                    <Image
                        source={{
                            uri: user?.profilePicUrl ?? "https://i0.wp.com/sbcf.fr/wp-content/uploads/2018/03/sbcf-default-avatar.png?ssl=1"
                        }}
                        style={{ width: 40, height: 40 }}
                        contentFit="cover"
                    />
                </ThemedView>
                <ThemedView>
                    <ThemedText className="text-xl font-semibold text-foreground">
                        {user?.name ?? "Usuário"}
                    </ThemedText>
                </ThemedView>
            </ThemedView>
            <Pressable
                className="h-10 w-10 items-center justify-center"
                onPress={logout}
            >
                <MaterialIcons name="logout" size={20} color="#ef4444" />
            </Pressable>
        </ThemedView>
    );
}