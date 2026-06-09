import React from 'react'
import {
    StyleSheet,
    Text,
    View,
    Image,
    TouchableOpacity,
} from 'react-native'
import { useState } from 'react';
import { useRoute } from '@react-navigation/native'
import { useNavigation } from '@react-navigation/native'
import DatePicker from 'react-native-date-picker';
const confirmbooking = () => {
    const route = useRoute();
    const navigation = useNavigation();

    const { data } = route.params || {};
    const [inDate, setinDate] = useState(new Date());
    const [outDate, setoutDate] = useState(new Date());

    const [openCheckIn, setOpenCheckIn] = useState(false);
    const [openCheckOut, setOpenCheckOut] = useState(false);
    const [selectedDate, setSelectedDate] = useState('');
    return (
        <View style={styles.container}>

            {/* Header */}
            <Text style={styles.header}>Confirm Booking</Text>

            {/* Info Section */}
            <View style={styles.card}>
                <Row label="Price/Day" value="$85.00" />
                <Row label="Dates" value="Feb 06-09" />
                <Row label="Room" value="1 Room" />
                <Row label="Guest" value="2 Guest" />
                <Row label="Number of Days" value="3 Days" />
                <Row label="Tax" value="$1.50" />
                <Row label="Total" value="$256.05" isTotal />
            </View>

            {/* Hotel Info */}
            <View style={styles.hotelContainer}>
                <Image
                    source={data.itemImage || require('../assests/images/booking1.png')}
                    style={styles.hotelImage}
                />
                <View>
                    <Text style={styles.hotelName}>{data.itemTitle}</Text>
                    <Text style={styles.hotelLocation}>
                        {data.itemLocation}
                    </Text>
                </View>
            </View>

            {/* Check In / Out */}
            <View style={styles.dateBox}>
                <View style={styles.dateItem}>
                    <Text style={styles.dateLabel}>Check In</Text>
                    <View style={{ alignItems: 'center', borderWidth: 1, borderColor: '#1e63e4', borderRadius: 50, width: 120, height: 18 }}>

                        <TouchableOpacity
                            style={styles.dateBtn}
                            onPress={() => setOpenCheckIn(true)}
                        >
                            <Text style={{ fontSize: 11 }}>
                                {inDate.toDateString()}
                            </Text>
                        </TouchableOpacity>

                        <DatePicker
                            modal
                            open={openCheckIn}
                            date={inDate}
                            mode="date"
                            onConfirm={(date) => {
                                setOpenCheckIn(false);
                                setinDate(date);

                                // ✅ FIX: reset outDate if invalid
                                if (date > outDate) {
                                    setoutDate(date);
                                }
                            }}
                            onCancel={() => setOpenCheckIn(false)}
                        />
                    </View>
                </View>

                <View style={styles.dateItem}>
                    <Text style={styles.dateLabel}>Check Out</Text>
                    <View style={{ alignItems: 'center', borderWidth: 1, borderColor: '#1e63e4', borderRadius: 50, width: 120, height: 18 }}>
                        <TouchableOpacity
                            style={styles.dateBtn}
                            onPress={() => setOpenCheckOut(true)}
                        >
                            <Text style={{ fontSize: 11 }}>
                                {outDate.toDateString()}
                            </Text>
                        </TouchableOpacity>

                        <DatePicker
                            modal
                            open={openCheckOut}
                            date={outDate}
                            minimumDate={inDate} // ✅ important
                            mode="date"
                            onConfirm={(date) => {
                                setOpenCheckOut(false);
                                setoutDate(date);
                            }}
                            onCancel={() => setOpenCheckOut(false)}
                        />
                    </View>
                </View>
            </View>

            {/* Button */}
            <TouchableOpacity onPress={() => navigation.navigate('PaymentScreen')} style={styles.button}>
                <Text style={styles.buttonText}>Proceed to pay</Text>
            </TouchableOpacity>

        </View>
    );
};

const Row = ({ label, value, isTotal }) => (
    <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <Text style={[styles.value, isTotal && styles.totalValue]}>
            {value}
        </Text>
    </View>
);

export default confirmbooking;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 16,
    },

    header: {
        fontSize: 22,
        fontWeight: '600',
        textAlign: 'center',
        marginBottom: 20,
        top: 30
    },

    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        marginBottom: 15,
        top: 50,
        width: 350,
        height: 250,
        alignSelf: 'center'

    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 10,
        borderBottomWidth: 0.5,
        borderColor: '#ccc',
    },

    label: {
        fontSize: 14,
        color: '#555',
    },

    value: {
        fontSize: 14,
        fontWeight: '500',
    },

    totalValue: {
        fontWeight: 'bold',
    },

    hotelContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 10,
        top: 70
    },

    hotelImage: {
        width: 60,
        height: 60,
        borderRadius: 10,
        marginRight: 10,
    },

    hotelName: {
        fontSize: 16,
        fontWeight: '500',

    },

    hotelLocation: {
        fontSize: 12,
        color: '#0c0c0c',
    },

    dateBox: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderRadius: 15,
        padding: 15,
        marginVertical: 20,
        borderColor: "#1b64eb",
        borderWidth: 1,
        top: 70
    },

    dateItem: {
        alignItems: 'center',
    },

    dateLabel: {
        fontSize: 12,
        color: '#555',
        marginBottom: 5,
    },

    dateValue: {
        fontSize: 13,
        fontWeight: '500',
        backgroundColor: '#fff',
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 10,
    },

    button: {
        backgroundColor: '#2F80ED',
        padding: 15,
        borderRadius: 25,
        alignItems: 'center',
        width: 180,
        alignSelf: 'center',
        top: 80
    },

    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500',
    },
});