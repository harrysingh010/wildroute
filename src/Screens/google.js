import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    StyleSheet,
    Alert,
} from 'react-native';

import {
    GoogleSignin,
    GoogleSigninButton,
} from '@react-native-google-signin/google-signin';

// Google configure karo — app start hone par ek baar
GoogleSignin.configure({
    webClientId: 'AIzaSyBQA7fh8Y-6leQgAiRZEL1H_5c16lawk48',
});

export default function App() {
    const [user, setUser] = useState(null); // null = koi login nahi

    // ✅ Login Function
    const login = async () => {
        try {
            await GoogleSignin.hasPlayServices();
            const result = await GoogleSignin.signIn();
            setUser(result);
        } catch (error) {
            Alert.alert('Login Failed', error.message);
        }
    };

    // ✅ Logout Function
    const logout = async () => {
        try {
            await GoogleSignin.signOut();
            setUser(null);
        } catch (error) {
            Alert.alert('Logout Failed', error.message);
        }
    };

    // ✅ Login Screen — jab koi logged in nahi
    if (!user) {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>Welcome</Text>
                <Text style={styles.subtitle}>Sign in with Google</Text>
                <GoogleSigninButton
                    size={GoogleSigninButton.Size.Wide}
                    color={GoogleSigninButton.Color.Dark}
                    onPress={login}
                />
            </View>
        );
    }

    // ✅ Profile Screen — jab user logged in hai
    return (
        <View style={styles.container}>
            <Image
                source={{ uri: user.user.photo }}
                style={styles.photo}
            />
            <Text style={styles.name}>{user.user.name}</Text>
            <Text style={styles.email}>{user.user.email}</Text>

            <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
                <Text style={styles.logoutText}>Sign Out</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1a1a1a',
        marginBottom: 6,
    },
    subtitle: {
        fontSize: 15,
        color: '#888888',
        marginBottom: 30,
    },
    photo: {
        width: 90,
        height: 90,
        borderRadius: 45,
        marginBottom: 14,
        borderWidth: 2,
        borderColor: '#4285F4',
    },
    name: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1a1a1a',
        marginBottom: 4,
    },
    email: {
        fontSize: 14,
        color: '#888888',
        marginBottom: 28,
    },
    logoutBtn: {
        backgroundColor: '#EA4335',
        paddingVertical: 12,
        paddingHorizontal: 35,
        borderRadius: 10,
    },
    logoutText: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: 'bold',
    },
});