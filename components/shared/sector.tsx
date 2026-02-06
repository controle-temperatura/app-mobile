import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import * as LucideIcons from 'lucide-nativewind';
import { UtensilsCrossedIcon } from 'lucide-nativewind';

type SectorData = {
    name: string;
    icon?: string;
};

export function Sector({ sector }: { sector: SectorData }) {
    const iconKey = sector.icon ?? 'Circle';
    
    const iconsMap = LucideIcons as any;
    const IconComponent = iconsMap[iconKey];

    if (!IconComponent ) {
        return (
            <ThemedView className="flex-col items-center justify-center gap-2">
                <UtensilsCrossedIcon size={40} color="#0f172a" />
                <ThemedText className="text-lg text-center font-medium">{sector.name}</ThemedText>
            </ThemedView>
        );
    }

    return (
        <ThemedView className="flex-col items-center justify-center gap-2 aspect-square">
            <IconComponent size={40} color="#0f172a" />
            <ThemedText className="text-lg text-center font-semibold" numberOfLines={1} ellipsizeMode="tail">{sector.name}</ThemedText>
        </ThemedView>
    );
}
