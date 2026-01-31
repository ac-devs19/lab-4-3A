import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="home"
        options={{
          headerShown: false,
          tabBarIcon: ({ ...props }) => <Ionicons name="home" {...props} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
          tabBarIcon: ({ ...props }) => <Ionicons name="person" {...props} />,
        }}
      />
      <Tabs.Screen
        name="contact"
        options={{
          headerShown: false,
          tabBarIcon: ({ ...props }) => (
            <Ionicons name="phone-landscape" {...props} />
          ),
        }}
      />
    </Tabs>
  );
}
