import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { api } from "@/lib/api";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { ChevronLeftIcon } from "lucide-nativewind";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, TextInput } from "react-native";
import Toast from "react-native-toast-message";

export default function RegisterTemperatureScreen() {
    const { sectorId } = useLocalSearchParams();
    const [sector, setSector] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);

    const [foods, setFoods] = useState<any>([]);
    const [selectedFood, setSelectedFood] = useState<any>(null);

    const [temperature, setTemperature] = useState<number>('0');
    const [observations, setObservations] = useState<string>('');

    const [isRegistering, setIsRegistering] = useState(false);

    const fetchFoods = async () => {
        setIsLoading(true);
        try {
            const timestamp = new Date().getTime();
            const response: any = await api.get(`/sectors/${sectorId}/foods?_t=${timestamp}`);
            setSector(response);
            setFoods(response.foods);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRegisterTemperature = async () => {
        setIsRegistering(true);
        console.log(selectedFood, temperature, observations);
        try {
            const response: any = await api.post(`/temperature-records`, {
                foodId: selectedFood,
                temperature: Number(temperature),
            });
            console.log("murilo deu certo");
            Toast.show({
                type: 'success',
                text1: 'Sucesso',
                text2: 'Temperatura registrada com sucesso'
            });
            router.back();
        } catch (error) {
            console.log("murilo deu errado");
            console.error(error);
            Toast.show({
                type: 'error',
                text1: 'Erro',
                text2: 'Erro ao registrar temperatura'
            });
        } finally {
            setIsRegistering(false);
        }
    }

    useFocusEffect(
        useCallback(() => {
            console.log('Sector detail screen focused, fetching foods...');
            fetchFoods();
        }, [sectorId])
    );

    return (
        <ScrollView className="flex-1">
            <ThemedView className="flex-1 p-4 gap-4">
                <ThemedView className="flex-row items-center gap-6 mt-2">
                    <Pressable onPress={() => router.back()}>
                        <ChevronLeftIcon size={20} color="#0f172a" />
                    </Pressable>
                    <ThemedText className="text-xl font-bold">{sector?.name}</ThemedText>
                </ThemedView>

                <ThemedView className="flex-col gap-2 mt-6 p-4 border border-[#d0d0d0] rounded-[10px] px-7 py-4">
                    <ThemedText className="text-xl font-bold">Selecionar</ThemedText>
                    <ScrollView className="mt-2 w-full">
                        <ThemedView className="flex-col gap-2">
                            {foods?.map((food: any) => (
                                <Pressable key={food.id} className={`border border-[#d0d0d0] rounded-[10px] p-3 w-full flex-row items-center justify-center gap-2 ${selectedFood === food.id ? 'bg-foreground' : ''}`} onPress={() => setSelectedFood(food.id)}>
                                    <ThemedText className={`text-md font-semibold ${selectedFood === food.id ? 'text-primary-foreground' : 'text-foreground'}`}>{food.name}</ThemedText>
                                </Pressable>
                            ))}
                        </ThemedView>
                    </ScrollView>
                </ThemedView>

                <ThemedView className="flex-col gap-2 mt-6 p-4 border border-[#d0d0d0] rounded-[10px] px-7 py-4">
                    <ThemedText className="text-xl font-bold">Temperatura Medida</ThemedText>
                    <ThemedView className="relative w-full">
                        <TextInput 
                            className="border border-[#d0d0d0] rounded-[10px] p-3 pr-12 w-full text-start text-xl font-bold" 
                            placeholder="Ex: 12"
                            keyboardType="numeric"
                            value={temperature}
                            onChangeText={setTemperature}
                        />
                        <ThemedView className="absolute right-3 top-0 bottom-0 justify-center">
                            <ThemedText className="text-xl font-bold">°C</ThemedText>
                        </ThemedView>
                    </ThemedView>
                </ThemedView>

                <ThemedView className="flex-col gap-2 mt-6 p-4 border border-[#d0d0d0] rounded-[10px] px-7 py-4">
                    <ThemedText className="text-xl font-bold">Observações</ThemedText>
                    <TextInput 
                        className="border border-[#d0d0d0] rounded-[10px] p-3 w-full text-start text-md h-32" 
                        placeholder="Ex: A temperatura foi medida às 10:00"
                        multiline={true}
                        textAlignVertical="top"
                        numberOfLines={4}
                    />
                </ThemedView>

                <Pressable disabled={isRegistering} className="bg-foreground py-3.5 rounded-[10px] items-center mt-4 text-primary-foreground mb-9" onPress={handleRegisterTemperature}>
                    <ThemedText className="text-lg font-bold text-primary-foreground">{isRegistering ? 'Registrando...' : 'Registrar Temperatura'}</ThemedText>
                </Pressable>
            </ThemedView>
        </ScrollView>

    );
}