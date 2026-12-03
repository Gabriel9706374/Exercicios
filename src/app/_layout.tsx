import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="ExemploTela"
        options={{ title: 'Exemplo Tela', headerShown: true }}
      />
    </Stack>
  )
}
