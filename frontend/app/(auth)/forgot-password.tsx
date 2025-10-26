import { ForgotPasswordForm } from '@/components/forgot-password-form';
import { Stack } from 'expo-router';
import { View } from 'react-native';

export default function ForgotPasswordScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Forgot Password' }} />
      <View className="flex-1 bg-background p-6">
        <View className="flex-1 justify-center">
          <ForgotPasswordForm />
        </View>
      </View>
    </>
  );
}

