
import React, { useState } from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Image } from 'react-native';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView
} from 'react-native';

const LoginScreen = ({ navigation }) => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, marginTop: 30 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
            >

                <View style={styles.container}>
                    <Text style={styles.title}>
                        WildRoute
                        <Image
                            source={require('../../assests/images/locationlogo.png')}
                            style={styles.logo}
                        />
                    </Text>

                    <Text style={styles.welcomeText}>Welcome back!</Text>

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

                    <View style={styles.row}>
                        <TouchableOpacity onPress={() => navigation.navigate('Forgot')}>
                            <Text style={styles.forgot}>Forgot Password?</Text>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        onPress={() => navigation.navigate('Main')}
                        style={styles.loginBtn}
                    >
                        <Text style={styles.loginText}>Log In</Text>
                    </TouchableOpacity>

                    <View style={styles.signupRow}>
                        <Text style={styles.signupText}>Don't have an account?</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                            <Text style={styles.signupBtn}> Sign Up</Text>
                        </TouchableOpacity>
                    </View>

                </View>

            </ScrollView>
        </KeyboardAvoidingView>
    );
};

export default LoginScreen;

const styles = StyleSheet.create({

    container: {
        flex: 15,
        backgroundColor: '#fff',
        padding: 10,
        paddingTop: 35
    },

    welcomeText: {
        fontSize: 20,
        fontWeight: '600',
        textAlign: 'center',
        marginTop: 5,
        marginBottom: 30
    },

    title: {
        fontSize: 35,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 80,
        marginTop: 10,
        paddingTop: 50
    },

    back: {
        fontSize: 22
    },

    text: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 12
    },

    icon: {
        marginTop: 10,
        marginRight: 10,
        flexDirection: 'row',
        color: '#376dd1'
    },

    label: {
        marginTop: 10,
        fontSize: 20,
        marginBottom: 5,
        flexDirection: 'row'
    },

    labelIcon: {
        marginRight: 10,
        flexDirection: 'row'
    },

    input: {
        borderBottomWidth: 0.5,
        borderBottomColor: "#ccc",
        padding: 10,
        paddingLeft: 0
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 25
    },

    forgot: {
        color: '#2F80ED',
        paddingLeft: 5,
        marginVertical: 10
    },

    loginBtn: {
        backgroundColor: '#2F80ED',
        height: 48,
        width: 156,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginBottom: 24
    },

    loginText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold'
    },

    signupRow: {
        flexDirection: 'row',
        justifyContent: 'center'
    },

    signupText: {
        color: 'gray'
    },

    signupBtn: {
        color: '#2F80ED',
        fontWeight: 'bold'
    },

    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 0.5,
        borderBottomColor: "#ccc",
    },

    logo: {
        width: 50,
        height: 50,
        marginRight: 10,
        flexDirection: 'row',
        paddingBottom: 40
    },

});