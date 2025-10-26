import { SocialConnections } from '@/components/social-connections';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import { validatePasswordForm } from '@/utility/validatePasswordForm';
import { validateContact } from '@/utility/validateContact';
import { Link } from 'expo-router';
import * as React from 'react';
import { useState, useRef, useEffect } from 'react';
import { Pressable, TextInput, View, ScrollView, Alert } from 'react-native';
import { Check, X } from 'lucide-react-native';

export function SignUpForm() {
  // contact formatting
  const [contact, setContact] = useState('');
  const { formatted, isValid, debouncedContact } = validateContact(contact, 500);
  const handleContactBlur = () => {
    if (isValid) {
      setContact(formatted);
    }
  };

  // password
  const passwordInputRef = useRef<TextInput>(null);
  const confirmPasswordInputRef = useRef<TextInput>(null);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const { isPasswordValid, passwordsMatch, debouncedPassword, debouncedConfirmPassword } =
    validatePasswordForm(password, confirmPassword, 500);

  function onEmailSubmitEditing() {
    passwordInputRef.current?.focus();
  }

  function onSubmit() {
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
    // TODO: Submit form and navigate to protected screen if successful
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
            <CardTitle className="text-center text-xl sm:text-left">Customer Form</CardTitle>
            <CardDescription className="text-center sm:text-left">
              Welcome! Please fill in the details to get started.
            </CardDescription>
          </CardHeader>
          <CardContent className="gap-6">
            <View className="gap-1.5">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Edison Malasan" autoCapitalize="words" />
            </View>
            <View className="gap-6">
              <View className="gap-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  placeholder="m@example.com"
                  keyboardType="email-address"
                  autoComplete="email"
                  autoCapitalize="none"
                  onSubmitEditing={onEmailSubmitEditing}
                  returnKeyType="next"
                  submitBehavior="submit"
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
                <Label htmlFor="contact">Contact Number</Label>
                <View className="relative">
                  <Input
                    id="contact"
                    keyboardType="phone-pad"
                    value={contact}
                    onChangeText={setContact}
                    onBlur={handleContactBlur}
                    maxLength={13}
                  />

                  {debouncedContact.length > 0 && (
                    <View className="absolute right-3 top-1/2 -translate-y-1/2">
                      {isValid ? <Check size={20} color="green" /> : <X size={20} color="red" />}
                    </View>
                  )}
                </View>
                {debouncedContact.length > 0 && !isValid && (
                  <Text className="mt-1 text-sm text-red-500">
                    Contact number must be 11 digits
                  </Text>
                )}
              </View>

              <View className="gap-1.5">
                <View>
                  <Label htmlFor="department">Department</Label>
                  <Input id="contact" placeholder="e.g. BSCS" keyboardType="default" />
                </View>
              </View>
              <Button className="w-full" onPress={onSubmit}>
                <Text>Continue</Text>
              </Button>
            </View>
            <View className="mt-2 flex-row justify-center">
              <Text className="text-center text-sm">Already have an account? </Text>
              <Link href="/(auth)/sign-in" asChild>
                <Pressable>
                  <Text className="text-sm underline underline-offset-4">Sign in</Text>
                </Pressable>
              </Link>
            </View>
            <View className="flex-row items-center">
              <Separator className="flex-1" />
              <Text className="px-4 text-sm text-muted-foreground">or</Text>
              <Separator className="flex-1" />
            </View>
            <SocialConnections />
          </CardContent>
        </Card>
      </View>
    </ScrollView>
  );
}
