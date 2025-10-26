import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Link } from 'expo-router';
import { UserIcon, StoreIcon, ArrowLeftIcon } from 'lucide-react-native';
import { View } from 'react-native';

export default function RegisterHubScreen() {
  return (
    <>
      <View className="flex-1 bg-background">
        <View className="flex-1 items-center justify-center px-6">
          <View className="w-full max-w-sm">
            <View className="mb-12 items-center">
              <Text variant="h3" className="mb-4 text-center">
                Choose Account Type
              </Text>
              <Text variant="small" className="max-w-sm text-center text-muted-foreground">
                Select the type of account you want to create
              </Text>
            </View>

            <View className="w-full gap-4">
              <Link href="/(auth)/signup-customer" asChild>
                <Button
                  size="lg"
                  className="h-24 w-full items-center justify-center rounded-xl border border-gray-300">
                  <View className="items-center justify-center">
                    <Icon as={UserIcon} className="mb-1 size-7 text-primary-foreground" />
                    <Text className="text-center text-base font-semibold">Customer</Text>
                    <Text className="text-center text-xs opacity-80">Order food from vendors</Text>
                  </View>
                </Button>
              </Link>

              <Link href="/(auth)/signup-vendor" asChild>
                <Button
                  size="lg"
                  className="h-24 w-full items-center justify-center rounded-xl border border-gray-300">
                  <View className="items-center justify-center">
                    <Icon as={StoreIcon} className="mb-1 size-7 text-primary-foreground" />
                    <Text className="text-center text-base font-semibold">Vendor</Text>
                    <Text className="text-center text-xs opacity-80">Sell food to customers</Text>
                  </View>
                </Button>
              </Link>
            </View>

            <View className="mt-12">
              <Text className="text-center text-muted-foreground">
                Already have an account?{' '}
                <Link href="/(auth)/sign-in" className="text-primary underline">
                  Sign In
                </Link>
              </Text>
            </View>
          </View>
        </View>
      </View>
    </>
  );
}
