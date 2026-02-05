import { Sector } from '@/components/shared/sector';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { api } from '@/lib/api';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

export default function SectorsScreen() {
    const [sectors, setSectors] = useState<any>([]);
    const [isLoading, setIsLoading] = useState(false);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const response: any = await api.get('/sectors/active?page=1&limit=9');
            setSectors(response.sectors);   
        } catch (error) {
            Alert.alert('Erro', 'Erro ao buscar setores');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <ThemedView className="flex-1 p-4">
            <ThemedText type="title">Registrar Temperatura</ThemedText>
            {isLoading ? (
                <ThemedText>Carregando...</ThemedText>
            ) : (
                <ThemedView className="grid grid-cols-3 grid-rows-3 gap-4 p-4">
                    {sectors?.map((sector: any) => (
                        <Sector key={sector.id} sector={sector} />
                    ))}
                </ThemedView>
            )}
        </ThemedView>
    );
}
