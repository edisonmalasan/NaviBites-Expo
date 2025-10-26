import { SignUpForm } from '@/components/signup-customer';
import { Stack } from 'expo-router';
import { View } from 'react-native';

export default function CustomerSignUpScreen() {
  return (
    <>
      <View className="flex-1 bg-background p-6">
        <View className="flex-1 justify-center">
          <SignUpForm />
        </View>
      </View>
    </>
  );
}
