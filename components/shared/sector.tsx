import { ThemedView } from '@/components/themed-view';
import * as LucideIcons from 'lucide-nativewind';
import { CircleIcon } from 'lucide-nativewind';
import { useEffect } from 'react';

type SectorData = {
  name: string;
  icon?: string;
};

export function Sector({ sector }: { sector: SectorData }) {
  const iconKey = sector.icon ?? 'Circle';
  
  useEffect(() => {
    console.log("SETOR", sector);
    console.log("ICON KEY", iconKey);
  }, [sector, iconKey])

  // Dynamically get the icon component with proper fallback
  const iconsMap = LucideIcons as any;
  const IconComponent = iconsMap[iconKey];

  console.log("ICON COMPONENT", IconComponent);
  
  // If icon not found, use CircleIcon as fallback
  if (!IconComponent || typeof IconComponent !== 'function') {
    console.warn(`Icon "${iconKey}" not found, using CircleIcon fallback`);
    return (
      <ThemedView className="flex-row items-center gap-3 w-full h-full">
        <CircleIcon size={40} color="#0f172a" />
      </ThemedView>
    );
  }

  return (
    <ThemedView className="flex-row items-center gap-3 w-full h-full">
      <IconComponent size={40} color="#0f172a" />
    </ThemedView>
  );
}
