import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'

const Onboarding1 = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <View style={styles.skipContainer}>
                <TouchableOpacity onPress={() => navigation.navigate('Onboarding3')}>
                    <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.Image1Container}>
                <Image source={require('../../assests/images/obrd2.png')} style={styles.Image1} />

            </View>
            <View style={styles.Image2Container}>
                <Image source={require('../../assests/images/2onbrd2.png')} style={styles.Image2} />

            </View>
            <View style={{ alignItems: 'center', backgroundColor: 'transparent', width: 180, height: 60, bottom: 50, left: 20 }}>
                <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black' }}>Book</Text>
            </View>
            <View style={{ width: 270, height: 50, bottom: 50, left: 40 }}>
                <Image source={require('../../assests/images/3onbrd2.png')} style={{ width: 270, height: 75, position: 'absolute', left: 0, top: -10 }} />
            </View>

            <View style={{ alignItems: 'center', backgroundColor: 'transparent', width: 250, height: 80, bottom: 100, left: 50 }}>
                <Text style={{ fontSize: 36, fontWeight: 'bold', marginRight: 10, color: 'white' }}>Reservations</Text>

            </View>
            <View style={{ bottom: 100, height: 50, width: 300, left: 39 }}>
                <Text style={{ fontSize: 15, color: 'gray', fontWeight: 'bold' }}>We are here to help you book tours with locals on-the-go and experience a wonderful trip.</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <View style={{
                    alignItems: 'center', bottom: 75, backgroundColor: '#2F80ED',
                    height: 43,
                    width: 287,
                    borderRadius: 30,
                    justifyContent: 'center',
                    alignItems: 'center',
                    alignSelf: 'center',
                }}>

                    <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>Login</Text>

                </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>

                <View style={{
                    alignItems: 'center', bottom: 28,
                    height: 43,
                    width: 287,
                    borderRadius: 30,
                    justifyContent: 'center',
                    alignItems: 'center',
                    alignSelf: 'center',
                    borderWidth: 1,
                    borderColor: '#2F80ED',
                    bottom: 60
                }}>

                    <Text style={{ color: 'black', fontSize: 16, fontWeight: 'bold' }}>Create account</Text>

                </View>
            </TouchableOpacity>
        </View>
    )
}

export default Onboarding1

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    skipContainer: {
        position: 'absolute',
        top: 40,
        right: 30,
    },
    skipText: {
        color: '#000',
        fontSize: 20,
        fontWeight: 'bold',
    },
    Image1Container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        top: 65,
    },
    Image1: {
        width: 320,
        height: 210,
    },
    Image2Container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        bottom: 40,
        left: 2,
    },
    Image2: {
        width: 259,
        height: 159,
    },

})
