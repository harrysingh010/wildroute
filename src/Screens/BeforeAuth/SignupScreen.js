import React, { useState } from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Image
} from 'react-native';



const LoginScreen = ({ navigation }) => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
                <MaterialIcons name="arrow-back-ios" size={24} color="black" />
            </TouchableOpacity>
            <Text style={styles.title}>WildRoute<Image source={require('../../assests/images/locationlogo.png')} style={styles.logo} /></Text>
            <Text style={styles.Text}>Create Account</Text>
            <Text style={styles.subtitle}>Sign up to continue</Text>
            <Text style={styles.label}>Full Name</Text>
            <View style={styles.inputContainer}>
                <MaterialIcons name="supervised-user-circle" size={24} color="black" />
                <TextInput
                    placeholder="Enter your full name"
                    value={name}
                    onChangeText={setName}
                />
            </View>
            <Text style={styles.label}>Email</Text>

            <View style={styles.inputContainer}>
                <MaterialIcons name="email" size={25} color="black" />
                <TextInput
                    placeholder="Enter your email"
                    value={email}
                    onChangeText={setEmail}
                />
            </View>

            <Text style={styles.label}>Password</Text>
            <View style={styles.inputContainer}>
                <MaterialIcons name="password" size={24} color="black" />
                <TextInput
                    placeholder="Enter your password"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />
            </View>
            <Text style={styles.label}>confirm password</Text>
            <View style={styles.inputContainer}>
                <MaterialIcons name="password" size={24} color="black" />
                <TextInput
                    placeholder="Confirm your password"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />
            </View>

            <TouchableOpacity style={styles.loginBtn} onPress={() => navigation.navigate('ProfileSetup1')}>
                <Text style={styles.loginText}>sign up</Text>
            </TouchableOpacity>
            <View style={styles.signupRow}>
                <Text style={styles.signupText}>Already have an account?</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                    <Text style={[styles.signupBtn]}> Login</Text>
                </TouchableOpacity>
            </View>

        </View>

    );
};

export default LoginScreen;

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 15,
        paddingTop: 30
    },
    back: {
        fontSize: 22,
        textAlign: 'top',
        marginBottom: 10
    },
    subtitle: {
        fontSize: 12,
        color: '#666',
        marginBottom: 20,
        textAlign: 'center'
    },

    Text: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10
    },


    label: {
        marginTop: 12,
        fontSize: 18,
        marginBottom: 5
    },

    input: {
        borderBottomWidth: 0.5,
        borderBottomColor: "#ccc",
        padding: 10,
        paddingLeft: 0
    },

    loginBtn: {
        backgroundColor: '#2F80ED',
        height: 48,
        width: 158,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        padding: 10
    },

    loginText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold'
    },


    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 0.5,
        borderBottomColor: "#ccc",
        marginBottom: 10
    },

    signupRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20
    },

    signupText: {
        fontSize: 16,
        color: '#666'
    },

    signupBtn: {
        fontSize: 16,
        color: '#2F80ED',
        fontWeight: 'bold'
    },
    title: {
        fontSize: 35,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 40,
        marginTop: 10,
        paddingTop: 10
    },
    logo: {
        width: 60,
        height: 60,
        marginBottom: 20
    }
});