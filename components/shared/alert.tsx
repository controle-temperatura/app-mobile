import { Feather } from "@expo/vector-icons";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";

interface AlertComponentProps {
    title: string;
    item: string;
    description: string;
    registeredTemperature: string;
    recommendedTemperature: string;
    type: "CRITICAL" | "ALERT";
}

export function AlertComponent({ title, description, item, registeredTemperature, recommendedTemperature, type }: AlertComponentProps) {
    return (
        <ThemedView className={`flex-col  gap-2 mt-6 p-4 border border-[#d0d0d0] rounded-[10px] px-3 py-4 ${type === "CRITICAL" ? "border-l-red-500 border-l-4 bg-red-500/10" : "border-l-yellow-500 border-l-4 bg-yellow-500/10    "}`}>
            <ThemedView className="flex-row justify-start gap-2 w-full bg-transparent">
                <Feather name="alert-triangle" size={20} color={type === "CRITICAL" ? "red" : "yellow"} />
                <ThemedText className={`text-lg font-bold ${type === "CRITICAL" ? "text-red-500" : "text-yellow-500"}`}>{title}</ThemedText>
            </ThemedView>
            <ThemedView className="flex flex-row gap-1 bg-transparent flex-1">
                <ThemedText className="text-md text-foreground font-bold" numberOfLines={1} ellipsizeMode="tail">{item}</ThemedText>
                <ThemedText className="text-md text-foreground flex-1" numberOfLines={1} ellipsizeMode="tail">{description}</ThemedText>
            </ThemedView>
            <ThemedView className="flex flex-row justify-between w-full mt-2 bg-transparent">
                <ThemedText className="text-md text-foreground font-bold">Temperatura registrada:</ThemedText>
                <ThemedText className={`text-md text-foreground font-bold ${type === "CRITICAL" ? "text-red-500" : "text-yellow-500"}`}>{registeredTemperature}</ThemedText>
            </ThemedView>
            <ThemedView className="flex flex-row justify-between w-full bg-transparent">
                <ThemedText className="text-md text-foreground font-bold">Temperatura recomendada:</ThemedText>
                <ThemedText className="text-md text-foreground font-bold">{recommendedTemperature}</ThemedText>
            </ThemedView>
        </ThemedView>
    );
}