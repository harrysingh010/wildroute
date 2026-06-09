import { StyleSheet, Text, View, TouchableOpacity, FlatList, Image } from 'react-native'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { useState } from 'react'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
const PaymentScreen = () => {
    const navigation = useNavigation();
    const [selected, setSelected] = useState('online');

    const Option = ({ label, value }) => (
        <TouchableOpacity
            style={styles.option}
            onPress={() => setSelected(value)}
        >
            <View style={styles.circle}>
                {selected === value && (
                    <MaterialIcons name="check" size={16} color="#007BFF" />
                )}
            </View>
            <Text style={styles.text}>{label}</Text>
        </TouchableOpacity>
    );
    const Paymethod = [
        { id: '1', image: require('../assests/images/visa.png') },
        { id: '2', image: require('../assests/images/payy.png') },

    ];

    const renderPaymethod = ({ item }) => (
        <View style={styles.paymethod}>
            <Image source={item.image} style={styles.paymethodImage} />
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={{ flexDirection: 'row', top: 35 }}>
                <TouchableOpacity style={{ right: 80 }} onPress={() => navigation.goBack()}>
                    <MaterialIcons name="arrow-back-ios" size={24} color="black" />
                </TouchableOpacity>
                <Text style={{ fontSize: 17 }}>Make Payment</Text>
            </View>
            <Text style={{ fontSize: 18, fontWeight: 'bold', top: 70, right: 50 }}>Select Payment Method</Text>
            <View style={{ top: 80, right: 120 }}>
                <Option label="Online" value="online" />
                <Option label="Cash" value="cash" />
            </View>
            <Text style={{ fontSize: 18, fontWeight: 'bold', top: 80, right: 110 }}>Select Card</Text>
            <FlatList style={{ top: 90, right: 100 }}
                data={Paymethod}
                renderItem={renderPaymethod}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
            />
            <View>
                <TouchableOpacity onPress={() => navigation.navigate('sunny')}>
                    <Text>Pay</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default PaymentScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },

    circle: {
        height: 22,
        width: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: '#007BFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    text: {
        fontSize: 16,
    },
    paymethod: {
        alignItems: 'center',
        marginRight: 20,
    },
    paymethodImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginBottom: 10,
    },
    paymethodText: {
        fontSize: 14,
    },
})