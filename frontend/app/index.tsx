import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Link, Stack, router } from 'expo-router';
import { MailIcon, XIcon } from 'lucide-react-native';
import { View } from 'react-native';
import { Image } from 'react-native';
import { ThemeToggleButton } from '@/components/theme-toggle-button';

const SCREEN_OPTIONS = {
  title: 'NaviBites',
  headerShown: false,
};

export default function AuthEntryScreen() {
  const handleExit = () => {
    // Navigate to Homepage (will setup later)
    router.back();
  };

  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />
      <View className="flex-1 bg-background">
        <View className="flex-row justify-between p-6 pt-12">
          <Button variant="ghost" size="icon" onPress={handleExit} className="rounded-full">
            <Icon as={XIcon} className="size-6" />
          </Button>
          <ThemeToggleButton />
        </View>

        <View className="flex-1 items-center justify-center px-6">
          <View className="mb-12">
            <Image
              source={require('@/assets/images/icon.png')}
              style={{ width: 80, height: 80 }}
              resizeMode="contain"
            />
          </View>

          <View className="mb-16 items-center">
            <Text variant="h1" className="mb-4 text-center">
              Welcome to NaviBites
            </Text>
            <Text variant="lead" className="max-w-sm text-center text-muted-foreground">
              Your campus food delivery companion
            </Text>
          </View>

          {/* Auth */}
          <View className="w-full gap-4">
            <Button size="lg" className="w-full">
              <Image
                source={{ uri: 'https://img.clerk.com/static/google.png?width=160' }}
                style={{ width: 20, height: 20 }}
                resizeMode="contain"
              />
              <Text>Continue with Google</Text>
            </Button>

            <Link href="/(auth)/sign-in" asChild>
              <Button variant="outline" size="lg" className="w-full">
                <Icon as={MailIcon} className="size-5" />
                <Text>Continue with Email</Text>
              </Button>
            </Link>
          </View>

          <View className="mt-16">
            <Text variant="small" className="text-center text-muted-foreground">
              By continuing, you agree to our{' '}
              <Text variant="small" style={{ textDecorationLine: 'underline' }}>
                Terms of Service
              </Text>{' '}
              and{' '}
              <Text variant="small" style={{ textDecorationLine: 'underline' }}>
                Privacy Policy
              </Text>
              .
            </Text>
          </View>
        </View>
      </View>
    </>
  );
}
