import { View, Text, Pressable } from 'react-native';
import { useColorScheme } from 'nativewind';
import { SunIcon, MoonIcon } from 'lucide-react-native';

export function ThemeToggleButton() {
  const { colorScheme, setColorScheme } = useColorScheme();

  return (
    <Pressable
      onPress={() => setColorScheme(colorScheme === 'dark' ? 'light' : 'dark')}
      className="items-center justify-center rounded-full bg-muted p-2">
      {colorScheme === 'dark' ? (
        <SunIcon size={22} color="white" />
      ) : (
        <MoonIcon size={22} color="black" />
      )}
    </Pressable>
  );
}
