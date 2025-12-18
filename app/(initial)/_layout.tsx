import { Stack } from 'expo-router';
import React from 'react';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function StackLayout() {
    const colorScheme = useColorScheme();

    return (
        <Stack
            screenOptions={{
                // These options configure the top header bar
                headerStyle: {
                    backgroundColor: Colors[colorScheme ?? 'light'].background,
                },
                headerTintColor: Colors[colorScheme ?? 'light'].tint,
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            }}>
            <Stack.Screen
                name="index"
                options={{
                    title: 'Home',
                    // usually you want to hide the back button on the main home screen
                    headerBackVisible: false,
                    headerShown: false,
                }}
            />
            <Stack.Screen
                name="explore"
                options={{
                    title: 'Explore',
                }}
            />
        </Stack>
    );
}