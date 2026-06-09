import React, { useState } from 'react'
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Image
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const SetNewPassword = () => {
    const navigation = useNavigation()
    const [password, setPassword] = useState('')
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
                <MaterialIcons name="arrow-back-ios" size={24} color="black" />
            </TouchableOpacity>
            <Text style={styles.title}>WildRoute<Image source={require('../../assests/images/locationlogo.png')} style={styles.logo} /></Text>
            <Text style={styles.sub}>SetNewPassword</Text>
            <Text style={styles.label}>NewPassword</Text>
            <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="Enter new password"
            />
            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="Confirm password"
            />
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Login')}>
                <Text style={styles.buttonText}>Go to Login</Text>
            </TouchableOpacity>
        </View>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        marginBottom: 190
    },
    sub: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        marginTop: 70
    },
    back: {
        fontSize: 20,
        fontWeight: 'bold',
        margin: 10,
        marginBottom: 20,
        marginTop: 0,
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
        marginTop: 10,
    },
    input: {
        borderBottomWidth: 0.5,
        borderBottomColor: "#ccc",
        padding: 10,
        paddingLeft: 0
    },
    button: {
        backgroundColor: '#007bff',
        padding: 10,
        borderRadius: 5,
        margin: 10,
    },
    buttonText: {
        color: '#fff',
        textAlign: 'center',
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

export default SetNewPassword