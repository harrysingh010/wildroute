// 
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Image,
    Alert
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

const ProfileSetup2 = ({ navigation }) => {

    const [image, setImage] = useState(null);

    const openGallery = () => {
        launchImageLibrary({ mediaType: 'photo' }, (response) => {
            if (!response.didCancel && !response.errorCode) {
                setImage(response.assets[0].uri);
            }
        });
    };

    const openCamera = () => {
        launchCamera({ mediaType: 'photo' }, (response) => {
            if (!response.didCancel && !response.errorCode) {
                setImage(response.assets[0].uri);
            }
        });
    };

    const selectImage = () => {
        Alert.alert('Select Profile Photo', 'Choose option', [
            { text: 'Camera', onPress: openCamera },
            { text: 'Gallery', onPress: openGallery },
            { text: 'Cancel', style: 'cancel' },
        ]);
    };

    return (
        <View style={styles.container}>
            <View style={{ flexDirection: 'row', alignItems: 'center', top: 40 }}>
                <TouchableOpacity style={{ right: 40 }} onPress={() => navigation.goBack()}>
                    <MaterialIcons name="arrow-back-ios" size={24} color="black" />
                </TouchableOpacity>

                <Text style={{ fontSize: 27, left: -10, fontFamily: 'Bold' }}>
                    Add Profile Pic
                </Text>

                <Text style={{ fontSize: 21, left: 35, color: '#080808' }}>
                    Skip
                </Text>
            </View>
            <TouchableOpacity onPress={selectImage} style={{ marginTop: 120 }}>
                <Image
                    source={
                        image
                            ? { uri: image }
                            : require('../../assests/images/logodef.png') // default image
                    }
                    style={styles.image}
                />
            </TouchableOpacity>


            <Text style={{ fontFamily: 'Regular', fontSize: 16, marginTop: 8, color: '#777' }}>
                Tap to select photo
            </Text>
            <View style={{ marginTop: 90, right: 50 }}>
                <Text style={{ color: '#0d0d0e', fontSize: 22, fontFamily: 'Bold' }}>Your Photo Should :</Text>
                <Text style={{ color: '#0d0d0e', fontSize: 17, fontFamily: 'Regular', marginTop: 13 }}>
                    *Show your face clearly
                </Text>
                <Text style={{ color: '#0d0d0e', fontSize: 17, fontFamily: 'Regular', marginTop: 5 }}>
                    *Be a close-up face
                </Text>
                <Text style={{ color: '#0d0d0e', fontSize: 17, fontFamily: 'Regular', marginTop: 5 }}>
                    *Be clear and sharp
                </Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <View style={{ backgroundColor: '#0293f3', width: 250, height: 40, borderRadius: 20, top: 70, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ color: '#fff', fontSize: 17, fontFamily: 'Regular' }}>Save</Text>
                </View>
            </TouchableOpacity>

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        top: 20
    },
    image: {
        width: 180,
        height: 180,
        borderRadius: 90,
        borderWidth: 2,
        borderColor: '#636464',
        bottom: 20
    },
});

export default ProfileSetup2;