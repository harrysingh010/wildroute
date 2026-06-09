
import { View, Image, TouchableOpacity } from 'react-native';
import { Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const BookingScreen1 = () => {

    const navigation = useNavigation();
    const route = useRoute();
    const { itemId, itemTitle, itemLocation, itemRating, itemImage } = route.params || {};

    const data = { itemId: itemId, itemTitle: itemTitle, itemLocation: itemLocation, itemRating: itemRating, itemImage: itemImage }

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <View style={{ height: 388, width: 393 }}>
                <Image source={itemImage || require('../assests/images/booking1.png')} style={{ width: 360, height: 360, borderRadius: 20, top: 0 }} />
            </View>
            <View>
                <TouchableOpacity style={{ bottom: 360, left: 10 }} onPress={() => navigation.goBack()}>
                    <MaterialIcons name="arrow-back-ios" size={24} color="black" />
                </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 15 }}>
                <View style={{ width: 150, height: 70, bottom: 50, left: 8 }}>
                    <Text style={{ fontSize: 24 }}>{itemTitle || 'Destination Title'}</Text>
                    <Text style={{ fontSize: 24 }}>{itemLocation || 'Location'}</Text>
                    <TouchableOpacity>
                        <Text style={{ fontSize: 16, color: '#1b64eb', top: 5 }}>Overview</Text>
                    </TouchableOpacity>
                </View>
                <View style={{ height: 70, bottom: 50, right: 8 }}>
                    <Text style={{ fontSize: 24, fontWeight: 'semibold' }}>${itemRating ? (itemRating * 20).toFixed(0) : '85'}/Day</Text>
                </View>
            </View>
            <View style={{ flexDirection: 'row', paddingHorizontal: 15, right: 10, bottom: 0 }}>
                <View style={{ flexDirection: 'row', paddingHorizontal: 15 }}>
                    <View>
                        <Image source={require('../assests/images/bluetime.png')} style={{ width: 27, height: 27 }} />
                    </View>
                    <View>
                        <Text style={{ fontSize: 10, fontWeight: '500', color: '#606061' }}>Duration</Text>
                        <Text style={{ fontSize: 10, fontWeight: '500' }}>3 Days</Text>
                    </View>
                </View>
                <View style={{ flexDirection: 'row', paddingHorizontal: 15, right: 8 }}>
                    <View>
                        <Image source={require('../assests/images/star.png')} style={{ width: 22, height: 22 }} />
                    </View>
                    <View>
                        <Text style={{ fontSize: 10, fontWeight: '500', color: '#606061' }}>Rating</Text>
                        <View style={{ flexDirection: 'row' }}>
                            <Text style={{ fontSize: 10, }}>{itemRating || '5.0'}</Text>
                            <Text style={{ fontSize: 10, color: '#606061' }}>(2.9k Reviews)</Text>
                        </View>
                    </View>
                </View>
            </View>
            <Text style={{ paddingHorizontal: 15, top: 20, fontSize: 10, color: 'rgb(96, 96, 97)', left: 10 }}>The Nautilus is a privately-owned luxury resort in the Baa atoll UNESCO biosphere reserve, near Hanifaru Bay where you can swim with manta rays in season. This natural island has its own outstanding coral reef just metres from its beaches.</Text>
            <View style={{ height: 1, backgroundColor: '#065bda', top: 38, width: '40%', height: 42, left: 100, borderRadius: 40 }}>
                <TouchableOpacity onPress={() => navigation.navigate('BookingScreen3', { data })}>
                    <Text style={{ fontSize: 16, color: '#f7f8f8', textAlign: 'center', top: 10 }}>Book Now</Text>
                </TouchableOpacity>
            </View>
            <View style={{ height: 1, top: 45, width: '40%', height: 42, left: 100, borderRadius: 40, borderColor: '#3774cf', borderWidth: 0.5 }}>
                <TouchableOpacity onPress={() => navigation.navigate('BookingScreen2', { data })}>
                    <Text style={{ fontSize: 16, color: '#080808', textAlign: 'center', top: 10 }}>More details</Text>
                </TouchableOpacity>
            </View>
        </View >
    );
};

export default BookingScreen1;