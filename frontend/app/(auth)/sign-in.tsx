import { SignInForm } from '@/components/sign-in-form';
import { Stack } from 'expo-router';
import { View } from 'react-native';

export default function SignInScreen() {
  return (
    <>
      <View className="flex-1 bg-background p-6">
        <View className="flex-1 justify-center">
          <SignInForm />
        </View>
      </View>
    </>
  );
}
