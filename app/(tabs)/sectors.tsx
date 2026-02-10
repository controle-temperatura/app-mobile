import { Sector } from '@/components/shared/sector';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { api } from '@/lib/api';
import { Link, router, useFocusEffect } from 'expo-router';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-nativewind';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, View } from 'react-native';

export default function SectorsScreen() {
    const [sectors, setSectors] = useState<any>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchData = async (page: number) => {
        setIsLoading(true);
        try {
            const timestamp = new Date().getTime();
            const response: any = await api.get(`/sectors/active?page=${page}&limit=9&_t=${timestamp}`);
            setSectors(response.sectors);
            setTotalPages(response.totalPages || 1);
        } catch (error) {
            Alert.alert('Erro', 'Erro ao buscar setores');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            console.log('Sectors screen focused, fetching data...');
            fetchData(currentPage);
        }, [currentPage])
    );

    const handleNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(prev => prev + 1);
        }
    };

    const handlePrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(prev => prev - 1);
        }
    };

    return (
        <ThemedView className="flex-1 p-4 gap-6">
            <ThemedView className="flex-row items-center gap-6 mt-2">
                <Pressable onPress={() => router.back()}>
                    <ChevronLeftIcon size={20} color="#0f172a" />
                </Pressable>
                <ThemedText className="text-xl font-bold">Registrar Temperatura</ThemedText>
            </ThemedView>
            
            {isLoading ? (
                <ThemedView className="flex-1 items-center justify-center">
                    <ActivityIndicator size="large" color="#0f172a" />
                </ThemedView>
            ) : (
                <>
                    <View className="flex-1 flex-row flex-wrap justify-between content-between">
                        {sectors?.map((sector: any) => (
                            <Link href={`/(tabs)/${sector?.id ?? ''}`} asChild>
                                <Pressable 
                                    key={sector.id}
                                    className="border border-border rounded-lg items-center justify-center"
                                    style={{ width: '32%', height: '31%' }}
                                >
                                    <Sector sector={sector} />
                                </Pressable>

                            </Link>
                        ))}
                    </View>

                    <ThemedView className="flex-row items-center justify-between py-4 border-t border-border">
                        <Pressable
                            className="flex-row items-center gap-2 px-4 py-2 rounded-lg bg-muted"
                            onPress={handlePrevPage}
                            disabled={currentPage === 1}
                            style={{ opacity: currentPage === 1 ? 0.5 : 1 }}
                        >
                            <ChevronLeftIcon size={20} color="#0f172a" />
                            <ThemedText className="font-medium">Anterior</ThemedText>
                        </Pressable>

                        <ThemedText className="font-medium">
                            Página {currentPage} de {totalPages}
                        </ThemedText>

                        <Pressable
                            className="flex-row items-center gap-2 px-4 py-2 rounded-lg bg-muted"
                            onPress={handleNextPage}
                            disabled={currentPage === totalPages}
                            style={{ opacity: currentPage === totalPages ? 0.5 : 1 }}
                        >
                            <ThemedText className="font-medium">Próxima</ThemedText>
                            <ChevronRightIcon size={20} color="#0f172a" />
                        </Pressable>
                    </ThemedView>
                </>
            )}
        </ThemedView>
    );
}
