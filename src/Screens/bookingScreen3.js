// 
import { Text, View, Image, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useRoute } from '@react-navigation/native'
import { useState } from 'react'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import DatePicker from 'react-native-date-picker';

const bookingScreen3 = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { data } = route.params || {};

    const [inDate, setinDate] = useState(new Date());
    const [outDate, setoutDate] = useState(new Date());

    // ✅ FIXED STATES
    const [openCheckIn, setOpenCheckIn] = useState(false);
    const [openCheckOut, setOpenCheckOut] = useState(false);

    return (
        <View style={{ flex: 1 }}>
            <View>
                <Image source={data.itemImage || require('../assests/images/booking1.png')} style={{ width: 390, height: 340, borderRadius: 20, top: 5 }} />
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'center', top: -320, width: 30, height: 30, left: 15 }}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialIcons name="arrow-back-ios" size={24} color="black" />
                </TouchableOpacity>
            </View>

            <View style={{ backgroundColor: 'white', bottom: 140, width: 360, height: 600, borderRadius: 30 }}>
                <View style={{ flexDirection: 'row', top: 10, borderBottomWidth: 1, borderBottomColor: 'gray', width: 400 }}>
                    <Text style={{ fontSize: 13, fontWeight: 'bold', marginHorizontal: 18 }}>Details</Text>
                    <Text style={{ fontSize: 13, fontWeight: 'bold', marginHorizontal: 18 }}>Reviews</Text>
                    <Text style={{ fontSize: 13, fontWeight: 'bold', marginHorizontal: 18 }}>Photos</Text>
                    <Text style={{ fontSize: 13, fontWeight: 'bold', marginHorizontal: 18 }}>Choose Date</Text>
                </View>

                <View style={{ width: 150, height: 70, bottom: -15, left: 1, borderBottomWidth: 1, width: 400 }}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold', left: 15 }}>
                        {data.itemTitle || 'Destination Title'}
                    </Text>
                    <Text style={{ fontSize: 16, left: 15 }}>
                        {data.itemLocation || 'Location'}
                    </Text>
                    <TouchableOpacity>
                        <Text style={{ fontSize: 16, color: '#1b64eb', top: 5, left: 15 }}>
                            Description
                        </Text>
                    </TouchableOpacity>
                </View>

                <View style={{ flexDirection: 'row', top: 15 }}>
                    <MaterialIcons name="access-time" size={24} color="#1b64eb" style={{ left: 15, top: 12 }} />
                    <Text style={{ fontSize: 18, left: 15, top: 12 }}>Opening Hours</Text>
                </View>

                <View style={{ flexDirection: 'row', top: 40, left: 15, borderBottomWidth: 1, borderBottomColor: 'gray', width: 400 }}>
                    <View style={{ left: 10 }}>
                        {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((d) => (
                            <Text key={d} style={{ fontSize: 15, marginVertical: 5 }}>{d}</Text>
                        ))}
                    </View>
                    <View style={{ left: 180 }}>
                        {Array(7).fill('24 Hours').map((t, i) => (
                            <Text key={i} style={{ fontSize: 15, marginVertical: 5 }}>{t}</Text>
                        ))}
                    </View>
                </View>

                <View style={{ flexDirection: 'row', top: 40, left: 15 }}>
                    <Text style={{ fontSize: 15, left: 1, top: 12 }}>check in</Text>
                    <Text style={{ fontSize: 15, left: 210, top: 12 }}>check out</Text>
                </View>

                {/* ✅ DATE PICKERS */}
                <View style={{ flexDirection: 'row', gap: 130, top: 70 }}>

                    {/* CHECK IN */}
                    <View style={{ flex: 1, alignItems: 'center' }}>
                        <TouchableOpacity
                            style={{ backgroundColor: 'white', borderColor: "#1b64eb", borderWidth: 1, borderRadius: 50, padding: 10 }}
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
                            }}
                            onCancel={() => setOpenCheckIn(false)}
                        />
                    </View>

                    {/* CHECK OUT */}
                    <View style={{ flex: 1, alignItems: 'center' }}>
                        <TouchableOpacity
                            style={{ backgroundColor: 'white', borderColor: "#1b64eb", borderWidth: 1, borderRadius: 50, padding: 10 }}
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
                            minimumDate={inDate}
                            mode="date"
                            onConfirm={(date) => {
                                setOpenCheckOut(false);
                                setoutDate(date);
                            }}
                            onCancel={() => setOpenCheckOut(false)}
                        />
                    </View>
                </View>

                <View style={{ backgroundColor: '#065bda', top: 70, width: '40%', height: 42, left: 110, borderRadius: 40 }}>
                    <TouchableOpacity onPress={() => navigation.navigate('SelectDate', { data: data })}>
                        <Text style={{ fontSize: 16, color: '#fff', textAlign: 'center', top: 10 }}>
                            Book Now
                        </Text>
                    </TouchableOpacity>
                </View>

            </View>
        </View>
    )
}

export default bookingScreen3;