import { Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function ExploreScreen() {
    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: 'Explore Page' }} />

            <Text style={styles.title}>Explore Content</Text>
            <Text style={styles.text}>
                This screen was pushed onto the stack.
            </Text>
            <Text style={styles.text}>
                Click the back arrow in the header to return home.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f5f5', // Slightly different color to see transition
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    text: {
        fontSize: 16,
        color: '#333',
        textAlign: 'center',
        marginHorizontal: 20,
        marginBottom: 10,
    },
});