import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            {/* You can override options per screen here if you want */}
            <Stack.Screen options={{ title: 'My Home' }} />

            <Text style={styles.title}>Welcome Home!</Text>
            <Text style={styles.subtitle}>This is the bottom of the stack.</Text>

            {/* This link pushes the explore screen */}
            <Link href="/explore" style={styles.link}>
                <Text style={styles.linkText}>Go to Explore Screen →</Text>
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 20,
    },
    link: {
        marginTop: 15,
        paddingVertical: 15,
    },
    linkText: {
        fontSize: 16,
        color: '#0a7ea4',
        fontWeight: 'bold',
    },
});