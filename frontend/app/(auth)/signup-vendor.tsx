import SignUpVendorForm from '@/components/signup-vendor';
import { Stack } from 'expo-router';
import { View } from 'react-native';

export default function VendorSignUpScreen() {
  return (
    <>
      <View className="flex-1 bg-background p-6">
        <View className="flex-1 justify-center">
          <SignUpVendorForm />
        </View>
      </View>
    </>
  );
}
