import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image
} from 'react-native'
import React from 'react'
import { useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { OtpInput } from 'react-native-otp-entry';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const OTPInputScreen = () => {
    const navigation = useNavigation()
    const [otp, setOtp] = useState('')
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
                <MaterialIcons name="arrow-back-ios" size={24} color="black" />
            </TouchableOpacity>
            <Text style={styles.title}>WildRoute<Image source={require('../../assests/images/locationlogo.png')} style={styles.logo} /></Text>
            <Text style={styles.text}>Enter OTP</Text>
            <OtpInput
                style={styles.input}
                value={otp}
                onChangeText={setOtp}
            />
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SetNewPassword')}>
                <Text style={styles.buttonText}>Verify OTP</Text>
            </TouchableOpacity>
        </View>
    )
}

export default OTPInputScreen
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 15,
        paddingTop: 30
    },
    text: {
        fontSize: 30,
        fontWeight: 'bold',
        margin: 10,
        marginBottom: 30,
        marginTop: 90,
        textAlign: 'center',
    },
    input: {
        height: 20,
        width: '50%',
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 5,
        padding: 10,
        margin: 10,
    },
    button: {
        backgroundColor: '#007bff',
        padding: 10,
        borderRadius: 5,
        margin: 10,
        marginTop: 35,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    back: {
        fontSize: 20,
        fontWeight: 'bold',
        margin: 10,
        marginBottom: 20,
        marginTop: 0,
    },
    title: {
        fontSize: 35,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 40,
        marginTop: 60,
        paddingTop: 10
    },
    logo: {
        width: 60,
        height: 60,
        marginBottom: 20
    }
})