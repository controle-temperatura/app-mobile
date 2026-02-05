import { Pressable, ScrollView } from 'react-native';

import { AlertComponent } from '@/components/shared/alert';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/hooks/use-auth';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Link } from 'expo-router';

export default function HomeScreen() {
    const { logout } = useAuth();
    const date = new Date();
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    const formattedDate = `${day}/${month}/${year}`;

    const weekday = date.toLocaleDateString('pt-BR', { weekday: 'long' }).charAt(0).toUpperCase() + date.toLocaleDateString('pt-BR', { weekday: 'long' }).slice(1);

    const __temp__Alerts = [
        {
            title: "Temperatura fora do limite",
            item: "Salada 1",
            description: "registrou temperatura fora do limite.",
            registeredTemperature: "15°C",
            recommendedTemperature: "8°C - 12°C",
            type: "CRITICAL"
        },
        {
            title: "Temperatura próxima do limite",
            item: "Salada 2",
            description: "registrou temperatura próxima do limite.",
            registeredTemperature: "12°C",
            recommendedTemperature: "8°C - 12°C",
            type: "ALERT"
        }
    ] as const

    return (
        <ScrollView className="flex-1">
            <ThemedView className="flex flex-col gap-4 p-4">
                <ThemedView className="flex-col items-center gap-2 mt-6 p-4 border border-[#d0d0d0] rounded-[10px] px-3 py-4">
                    <ThemedView className="flex-row justify-start items-center gap-2 w-full">
                        <MaterialCommunityIcons name="calendar-today" size={20} color="#0f172a" />
                        <ThemedText className="font-bold text-xl">{weekday} - {formattedDate}</ThemedText>
                    </ThemedView>
                    <ThemedView className="flex-row justify-between gap-2 w-full">
                        <ThemedText className="text-md text-foreground">Medições realizadas hoje</ThemedText>
                        <ThemedText className="text-md text-foreground">10</ThemedText>
                    </ThemedView>
                </ThemedView>

                <ThemedView className="flex-col items-center gap-2 mt-6 p-4 border border-[#d0d0d0] rounded-[10px] px-3 py-4">
                    <ThemedView className="flex-row justify-start items-center gap-2 w-full">
                        <MaterialCommunityIcons name="magnify" size={20} color="#0f172a" />
                        <ThemedText className="text-xl font-bold">Realizar Medição</ThemedText>
                    </ThemedView>
                    <ThemedView className="flex-row justify-between gap-2 w-full mt-4">
                        <Link href="/(tabs)/sectors" asChild>
                            <Pressable className="border border-[#d0d0d0] rounded-[10px] p-3 w-full flex-row items-center justify-center gap-2">
                                <Feather name="thermometer" size={20} color="#0f172a" />
                                <ThemedText className="text-center text-md font-semibold">
                                    Registrar Temperatura
                                </ThemedText>
                            </Pressable>
                        </Link>
                    </ThemedView>
                    <Pressable className="border border-[#d0d0d0] rounded-[10px] p-3 w-full flex-row items-center justify-center gap-2">
                        <MaterialCommunityIcons name="spray" size={20} color="#0f172a" />
                        <ThemedText className="text-center text-md font-semibold">Registrar Higienização</ThemedText>
                    </Pressable>
                </ThemedView>

                <ThemedView className="flex-col gap-2 mt-6 p-4 border border-[#d0d0d0] rounded-[10px] px-3 py-4">
                    <ThemedView className="flex flex-row items-center gap-2 bg-transparent">
                        <Feather name="alert-circle" size={20} color="#0f172a" />
                        <ThemedText className="text-lg font-bold">Alertas</ThemedText>
                    </ThemedView>
                    {__temp__Alerts.map((alert) => (
                        <AlertComponent key={alert.title} title={alert.title} item={alert.item} description={alert.description} registeredTemperature={alert.registeredTemperature} recommendedTemperature={alert.recommendedTemperature} type={alert.type} />
                    ))}
                </ThemedView>
            </ThemedView>
        </ScrollView>
    );
}
