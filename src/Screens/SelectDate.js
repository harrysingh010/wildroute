
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Calendar } from 'react-native-calendars';
import { useState } from 'react';
import { useRoute } from '@react-navigation/native'
import DatePicker from 'react-native-date-picker';

const SelectDate = ({ navigation }) => {
    const route = useRoute();
    const { data } = route.params || {};
    const [inDate, setinDate] = useState(new Date());
    const [outDate, setoutDate] = useState(new Date());

    const [openCheckIn, setOpenCheckIn] = useState(false);
    const [openCheckOut, setOpenCheckOut] = useState(false);
    const [count, setCount] = useState(0);
    const [selectedDate, setSelectedDate] = useState('');

    return (
        <View style={{ backgroundColor: 'white', flex: 1 }}>

            {/* HEADER */}
            <View style={{ flexDirection: 'row' }}>
                <View style={{ padding: 10, width: 100, height: 60, top: 20 }}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <MaterialIcons name="arrow-back-ios" size={24} color="black" />
                    </TouchableOpacity>
                </View>

                <Text style={{ fontSize: 20, fontWeight: 'bold', top: 30 }}>
                    Choose Date
                </Text>
            </View>

            {/* CALENDAR */}
            <View style={{ marginTop: 20 }}>
                <Calendar
                    onDayPress={(day) => {
                        setSelectedDate(day.dateString);
                    }}

                    markedDates={
                        selectedDate
                            ? {
                                [selectedDate]: {
                                    selected: true,
                                    selectedColor: '#007BFF',
                                },
                            }
                            : {}
                    }

                    enableSwipeMonths={true}
                    hideArrows={false}
                    renderArrow={(direction) => (
                        <MaterialIcons
                            name={direction === 'left' ? 'chevron-left' : 'chevron-right'}
                            size={28}
                            color="black"
                        />
                    )}
                />
            </View>
            <View style={{
                top: 50, backgroundColor: 'white',
                borderColor: "#1b64eb",
                borderWidth: 1,
                borderRadius: 30,
                height: 180,
                width: 320,
                left: 20
            }}>
                {/* CHECK IN / OUT */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-around', top: 50 }}>

                    {/* CHECK IN */}
                    <View style={{ alignItems: 'center' }}>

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

                    {/* CHECK OUT */}
                    <View style={{ alignItems: 'center' }}>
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

                <View style={{
                    flexDirection: 'row', alignItems: 'center', backgroundColor: 'white',
                    borderColor: "#1b64eb",
                    borderWidth: 1,
                    borderRadius: 50,
                    width: 100,
                    left: 110,
                    top: 90
                }}>
                    <TouchableOpacity onPress={() => count > 1 && setCount(count - 1)}>
                        <Text style={{ fontSize: 20 }}>➖</Text>
                    </TouchableOpacity>
                    <Text style={{ marginHorizontal: 20, fontSize: 18 }}>
                        {count}
                    </Text>
                    <TouchableOpacity onPress={() => setCount(count + 1)}>
                        <Text style={{ fontSize: 20 }}>➕</Text>
                    </TouchableOpacity>

                </View>
                <View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', left: 50, bottom: 35 }}>
                        <Text style={{ fontSize: 16 }}>Cheq in</Text>
                        <Text style={{ fontSize: 16, left: 90 }}>Cheq out</Text>
                    </View>
                    <Text style={{ fontSize: 16, left: 130, top: 20 }}>Guests</Text>


                </View>
                <View style={{ backgroundColor: '#065bda', top: 90, width: '40%', height: 42, left: 110, borderRadius: 40 }}>
                    <TouchableOpacity onPress={() => navigation.navigate('ConfirmBooking', { data: data })}>
                        <Text style={{ fontSize: 16, color: '#fff', textAlign: 'center', top: 10 }}>
                            Save Changes
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

        </View>
    )
}

export default SelectDate

const styles = StyleSheet.create({
    dateBtn: {
        backgroundColor: 'white',
        borderColor: "#1b64eb",
        borderWidth: 1,
        borderRadius: 50,
        padding: 10
    }
});