import { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, TextInput } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useLogin } from '@/hooks/use-login';
import { SvgUri } from 'react-native-svg';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const { handleLogin, isLoading, error } = useLogin();

  const onSubmit = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setFormError('Informe email e senha');
      return;
    }

    setFormError(null);
    await handleLogin(trimmedEmail, password);
  };

  return (
    <ThemedView className="flex-1 p-6 justify-center">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ThemedView className="items-center mb-4">
          <SvgUri
            uri="https://aneto.com.br/wp-content/uploads/2025/05/logo.svg"
            width={180}
            height={60}
          />
        </ThemedView>

        <ThemedView className="gap-3 mt-6 border border-[#d0d0d0] rounded-[10px] px-3 py-4">
          <ThemedView className="flex-col items-center gap-2">
            <ThemedText className='text-2xl font-bold'>Bem vindo!</ThemedText>
            <ThemedText className='text-sm text-muted-foreground'>Entre na sua conta Aneto</ThemedText>
          </ThemedView>
          <ThemedView className="flex-col gap-2">
            <ThemedText>Email</ThemedText>
            <TextInput
              className="border border-[#d0d0d0] rounded-[10px] px-3.5 py-3 text-base bg-white"
              placeholder="Email"
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              textContentType="emailAddress"
              value={email}
              onChangeText={setEmail}
              editable={!isLoading}
            />
          </ThemedView>
          <ThemedView className="flex-col gap-2">
            <ThemedText>Senha</ThemedText>
            <TextInput
              className="border border-[#d0d0d0] rounded-[10px] px-3.5 py-3 text-base bg-white"
              placeholder="********"
              secureTextEntry
              textContentType="password"
              value={password}
              onChangeText={setPassword}
              editable={!isLoading}
            />
          </ThemedView>

          {(formError || error) && (
            <ThemedText className="text-destructive">{formError || error}</ThemedText>
          )}

          <Pressable
            className="bg-foreground py-3.5 rounded-[10px] items-center mt-4 text-primary-foreground"
            style={({ pressed }) => ({
              opacity: isLoading ? 0.6 : pressed ? 0.85 : 1,
            })}
            onPress={onSubmit}
            disabled={isLoading}>
            {isLoading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <ThemedText className="text-white font-semibold text-base">Entrar</ThemedText>
            )}
          </Pressable>
        </ThemedView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}
