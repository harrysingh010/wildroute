import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'

const Onboarding1 = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <View style={styles.skipContainer}>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                    <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.Image1Container}>
                <Image source={require('../../assests/images/onbrd3.png')} style={styles.Image1} />

            </View>
            <View style={{ alignItems: 'center', backgroundColor: 'transparent', width: 200, height: 60, bottom: 13, left: 75 }}>
                <Text style={{ fontSize: 38, fontWeight: 'bold', color: 'black' }}>Find New</Text>
            </View>
            <View style={{ width: 270, height: 50, bottom: 20, left: 40 }}>
                <Image source={require('../../assests/images/3onbrd2.png')} style={{ width: 250, height: 70, position: 'absolute', left: 14, top: -5 }} />
            </View>

            <View style={{ alignItems: 'center', backgroundColor: 'transparent', width: 250, height: 80, bottom: 71, left: 50 }}>
                <Text style={{ fontSize: 40, fontWeight: 'bold', marginRight: 10, color: 'white' }}>Locations</Text>

            </View>
            <View style={{ alignItems: 'center', backgroundColor: 'transparent', width: 180, height: 60, bottom: 95, left: 85 }}>
                <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black' }}>To Visit</Text>
            </View>
            <View style={{ bottom: 100, height: 50, width: 300, left: 39 }}>
                <Text style={{ fontSize: 15, color: 'gray', fontWeight: 'bold' }}>Worried about new places to visit and explore ? We’ve got you covered.</Text>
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
        top: 26,
    },
    Image1: {
        width: 310,
        height: 334,
    },
})
