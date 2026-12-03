import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{ title: 'Principal', headerShown: true }}
      />

      <Tabs.Screen
        name="exercicios"
        options={{ title: 'Exercícios', headerShown: true }}
      />

      <Tabs.Screen
        name="exemplos"
        options={{ title: 'Exemplos', headerShown: true }}
      />
    </Tabs>
  )
}
