import React, { useEffect } from 'react';
import { View, StyleSheet, ImageBackground, Text, Image } from 'react-native';

const SplashScreen = ({ navigation }) => {

    useEffect(() => {
        setTimeout(() => {
            navigation.replace('Onboarding1'); // change to your main screen
        }, 2500);
    }, []);

    return (
        <View style={styles.container}>
            <ImageBackground
                source={{
                    uri: 'https://images.unsplash.com/photo-1516655855035-d5215bcb5604?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // your online image
                }}
                style={styles.logo}
            />
            <View style={styles.textContainer}>
                <View style={styles.rowContainer}>
                    <Text style={styles.text}>WildRoute</Text>
                    <Image source={require('../../assests/images/locationlogo.png')} style={styles.locationIcon} />
                </View>
            </View>
        </View>

    );
};

export default SplashScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logo: {
        width: 380,
        height: 800,
        resizeMode: 'cover',
        opacity: 0.9,
        marginBottom: 50,
    },
    textContainer: {
        position: 'absolute',
        textAlign: 'center',
        width: '90%',
        justifyContent: 'center',
        alignItems: 'center',
        top: 30,
        marginTop: 300,
    },
    text: {
        fontSize: 45,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 70,
        fontStyle: 'italic'
    },
    rowContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    locationIcon: {
        width: 70,
        height: 70,
        marginRight: 10,
        marginBottom: 65,
        marginLeft: 10
    },
});