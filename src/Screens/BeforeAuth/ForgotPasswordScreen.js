import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Image
} from 'react-native';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const ForgotScreen = () => {
    const navigation = useNavigation();
    const [email, setEmail] = useState('');
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
                <MaterialIcons name="arrow-back-ios" size={24} color="black" />
            </TouchableOpacity>
            <Text style={styles.title}>WildRoute<Image source={require('../../assests/images/locationlogo.png')} style={styles.logo} /></Text>
            <Text style={styles.sub}>Forgot Password</Text>
            <Text style={styles.label}>Email</Text>
            <View style={styles.inputContainer}>
                <MaterialIcons name="email" size={25} color="black" />
                <TextInput
                    placeholder="Enter your email"
                    value={email}
                    onChangeText={setEmail}
                />
            </View>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('OTPInputScreen')}>
                <Text style={styles.buttonText}>Send otp</Text>
            </TouchableOpacity>
        </View>
    );
};

export default ForgotScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 35,
        paddingTop: 35
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 0.5,
        borderBottomColor: "#ccc",
    },
    sub: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        marginTop: 50
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 10,
        marginVertical: 10,
    },
    button: {
        backgroundColor: '#007AFF',
        padding: 10,
        borderRadius: 15,
        marginVertical: 10,
        height: 48,
        width: 158,
        alignSelf: 'center'
    },
    buttonText: {
        color: '#fff',
        textAlign: 'center',
        fontSize: 16,
        fontWeight: 'bold'
    },
    back: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 70
    },
    title: {
        fontSize: 35,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 70,
        marginTop: 0,
        paddingTop: 10
    },
    logo: {
        width: 60,
        height: 60,
        marginBottom: 20
    }
});