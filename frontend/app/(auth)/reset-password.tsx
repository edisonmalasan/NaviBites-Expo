import { ResetPasswordForm } from '@/components/reset-password-form';
import { Stack } from 'expo-router';
import { View } from 'react-native';

export default function ResetPasswordScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Reset Password' }} />
      <View className="flex-1 bg-background p-6">
        <View className="flex-1 justify-center">
          <ResetPasswordForm />
        </View>
      </View>
    </>
  );
}

