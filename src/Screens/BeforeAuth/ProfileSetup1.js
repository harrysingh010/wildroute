import React from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const ProfileSetup1 = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <View style={{ flexDirection: 'row', alignItems: 'center', top: 40 }}>
                <TouchableOpacity style={{ right: 100 }} onPress={() => navigation.goBack()}>
                    <MaterialIcons name="arrow-back-ios" size={24} color="black" />
                </TouchableOpacity>
                <Text style={{ fontSize: 27, left: -10, fontFamily: 'Bold' }}>Profile</Text>
            </View>
            <View style={{ flex: 1, alignItems: 'center', top: 80, paddingHorizontal: 35, }}>
                <Text style={{ fontSize: 14, color: '#666' }}>Setup your profile in the best way you would like to be addressed.</Text>
            </View>
            <View style={{ paddingHorizontal: 35, width: '100%', bottom: 120 }}>
                <Text style={{ fontSize: 16, color: '#666' }}>Username</Text>
                <TextInput
                    style={{ height: 40, borderColor: 'gray', borderWidth: 1, width: '100%', marginTop: 10, bottom: 10, borderRadius: 10 }}
                    placeholder=" Enter Username"
                    placeholderTextColor="#999"
                    textAlignVertical="center"
                />
                <Text style={{ fontSize: 16, color: '#666' }}>Bio</Text>
                <TextInput
                    style={{ borderColor: 'gray', borderWidth: 1, width: '100%', marginTop: 10, bottom: 10, borderRadius: 10, height: 70 }}
                    placeholder=" Enter Text"
                    placeholderTextColor="#999"
                    textAlignVertical="top"
                />
                <Text style={{ fontSize: 16, color: '#666' }}>Location</Text>
                <TextInput
                    style={{ height: 40, borderColor: 'gray', borderWidth: 1, width: '100%', marginTop: 10, bottom: 10, borderRadius: 10 }}
                    placeholder=" Enter location"
                    placeholderTextColor="#999"
                    textAlignVertical="center"
                />
                <Text style={{ fontSize: 16, color: '#666' }}>Date of Birth</Text>
                <TextInput
                    style={{ height: 40, borderColor: 'gray', borderWidth: 1, width: '100%', marginTop: 10, bottom: 10, borderRadius: 10 }}
                    placeholder=" Enter DOB"
                    placeholderTextColor="#999"
                    textAlignVertical="center"
                />
                <Text style={{ fontSize: 16, color: '#666' }}>Gender</Text>
                <TextInput
                    style={{ height: 40, borderColor: 'gray', borderWidth: 1, width: '100%', marginTop: 10, bottom: 10, borderRadius: 10 }}
                    placeholder=" Male"
                    placeholderTextColor="#999"
                    textAlignVertical="center"
                />
                <Text style={{ fontSize: 16, color: '#666' }}>Job title</Text>
                <TextInput
                    style={{ height: 40, borderColor: 'gray', borderWidth: 1, width: '100%', marginTop: 10, bottom: 10, borderRadius: 10 }}
                    placeholder=" Enter job title"
                    placeholderTextColor="#999"
                    textAlignVertical="center"
                />
            </View>
            <View style={{ paddingHorizontal: 35, width: '100%', bottom: 80 }}>
                <TouchableOpacity onPress={() => navigation.navigate('ProfileSetup2')} style={{ backgroundColor: '#007AFF', padding: 15, borderRadius: 10, alignItems: 'center' }}>
                    <Text style={{ color: 'white', fontSize: 16 }}>Next</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
    },
});

export default ProfileSetup1;