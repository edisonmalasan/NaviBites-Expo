import { SocialConnections } from '@/components/social-connections';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import { validatePasswordForm } from '@/utility/validatePasswordForm';
import { Link } from 'expo-router';
import * as React from 'react';
import { useRef, useState } from 'react';
import { Check, X } from 'lucide-react-native';
import { Pressable, TextInput, View, Image, ScrollView, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function SignUpVendorForm() {
  const passwordInputRef = React.useRef<TextInput>(null);
  const confirmPasswordInputRef = useRef<TextInput>(null);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const { isPasswordValid, passwordsMatch, debouncedPassword, debouncedConfirmPassword } =
    validatePasswordForm(password, confirmPassword, 500);

  const [formData, setFormData] = React.useState({
    shop_name: '',
    email: '',
    password: '',
    contact_number: '',
    delivery_radius: '',
    delivery_fee: '',
    businessPermitUri: null as string | null,
  });

  const [uploading, setUploading] = React.useState(false);

  function onEmailSubmitEditing() {
    passwordInputRef.current?.focus();
  }

  async function handlePickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert('Permission to access gallery is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      setFormData({ ...formData, businessPermitUri: result.assets[0].uri });
    }
  }

  async function onSubmit() {
    if (!password || !confirmPassword) {
      Alert.alert('Missing Fields', 'Please fill in all password fields.');
      return;
    }
    if (!isPasswordValid) {
      Alert.alert('Invalid Password', 'Password must be at least 8 characters long.');
      return;
    }
    if (!passwordsMatch) {
      Alert.alert('Password Mismatch', 'Passwords do not match. Please try again.');
      return;
    }

    Alert.alert('Success', 'Passwords match! Submitting form...');
    // TODO: Submit form
  }

  return (
    <ScrollView
      className="flex-1"
      contentContainerStyle={{ padding: 0 }}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled">
      <View className="gap-6">
        <Card className="border-border/0 shadow-none sm:border-border sm:shadow-sm sm:shadow-black/5">
          <CardHeader>
            <CardTitle className="text-center text-xl sm:text-left">Vendor Form</CardTitle>
            <CardDescription className="text-center sm:text-left">
              Please provide your business details to register.
            </CardDescription>
          </CardHeader>
          <CardContent className="gap-6">
            <View className="gap-4">
              {/* Shop Name */}
              <View className="gap-1.5">
                <Label>Shop Name</Label>
                <Input
                  placeholder="Your shop name"
                  value={formData.shop_name}
                  onChangeText={(t) => setFormData({ ...formData, shop_name: t })}
                />
              </View>

              <View className="gap-1.5">
                <Label>Contact Number</Label>
                <Input
                  placeholder="09XXXXXXXXX"
                  keyboardType="phone-pad"
                  value={formData.contact_number}
                  onChangeText={(t) => setFormData({ ...formData, contact_number: t })}
                />
              </View>

              <View className="gap-1.5">
                <Label>Email</Label>
                <Input
                  placeholder="m@example.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={formData.email}
                  onChangeText={(t) => setFormData({ ...formData, email: t })}
                  onSubmitEditing={onEmailSubmitEditing}
                  returnKeyType="next"
                />
              </View>

              <View className="gap-1.5">
                <Label htmlFor="password">Password</Label>
                <View className="relative">
                  <Input
                    ref={passwordInputRef}
                    id="password"
                    placeholder="Enter password"
                    secureTextEntry
                    returnKeyType="next"
                    onChangeText={setPassword}
                    value={password}
                  />
                  {debouncedPassword.length > 0 && (
                    <View className="absolute right-3 top-1/2 -translate-y-1/2">
                      {isPasswordValid ? (
                        <Check size={20} color="green" />
                      ) : (
                        <X size={20} color="red" />
                      )}
                    </View>
                  )}
                </View>
                {debouncedPassword.length > 0 && !isPasswordValid && (
                  <Text className="mt-1 text-sm text-red-500">
                    Password must be at least 8 characters long
                  </Text>
                )}
              </View>

              <View className="gap-1.5">
                <Label htmlFor="confirmPassword">Confirm Password</Label>

                <View className="relative">
                  <Input
                    ref={confirmPasswordInputRef}
                    id="confirmPassword"
                    placeholder="Re-enter password"
                    secureTextEntry
                    returnKeyType="send"
                    onChangeText={setConfirmPassword}
                    value={confirmPassword}
                    onSubmitEditing={onSubmit}
                    className="pr-10"
                  />
                  {debouncedConfirmPassword.length > 0 && (
                    <View className="absolute right-3 top-1/2 -translate-y-1/2">
                      {passwordsMatch ? (
                        <Check size={20} color="green" />
                      ) : (
                        <X size={20} color="red" />
                      )}
                    </View>
                  )}
                </View>
                {debouncedConfirmPassword.length > 0 && !passwordsMatch && (
                  <Text className="mt-1 text-sm text-red-500">Passwords do not match</Text>
                )}
                {debouncedConfirmPassword.length > 0 && passwordsMatch && (
                  <Text className="mt-1 text-sm text-green-500">Password match</Text>
                )}
              </View>

              <View className="gap-1.5">
                <Label>Delivery Radius (km)</Label>
                <Input
                  placeholder="e.g. 1"
                  keyboardType="numeric"
                  value={formData.delivery_radius}
                  onChangeText={(t) => setFormData({ ...formData, delivery_radius: t })}
                />
              </View>

              <View className="gap-1.5">
                <Label>Delivery Fee (₱)</Label>
                <Input
                  placeholder="e.g. 10"
                  keyboardType="numeric"
                  value={formData.delivery_fee}
                  onChangeText={(t) => setFormData({ ...formData, delivery_fee: t })}
                />
              </View>

              <View className="gap-1.5">
                <Label>Business Permit</Label>
                <Button variant="outline" onPress={handlePickImage}>
                  <Text>{formData.businessPermitUri ? 'Change Image' : 'Upload Image'}</Text>
                </Button>
                {formData.businessPermitUri && (
                  <Image
                    source={{ uri: formData.businessPermitUri }}
                    style={{ width: 150, height: 150, borderRadius: 10, marginTop: 10 }}
                  />
                )}
              </View>

              <Button className="mt-4 w-full" onPress={onSubmit} disabled={uploading}>
                <Text>{uploading ? 'Registering...' : 'Register Vendor'}</Text>
              </Button>

              <View className="mt-2 flex-row justify-center">
                <Text className="text-center text-sm">Already have an account? </Text>
                <Link href="/(auth)/sign-in" asChild>
                  <Pressable>
                    <Text className="text-sm underline underline-offset-4">Sign in</Text>
                  </Pressable>
                </Link>
              </View>

              <View className="mt-4 flex-row items-center">
                <Separator className="flex-1" />
                <Text className="px-4 text-sm text-muted-foreground">or</Text>
                <Separator className="flex-1" />
              </View>
              <SocialConnections />
            </View>
          </CardContent>
        </Card>
      </View>
    </ScrollView>
  );
}
