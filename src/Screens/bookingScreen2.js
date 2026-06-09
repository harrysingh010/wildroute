
import { View, Image, TouchableOpacity, FlatList } from 'react-native';
import { Text } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const BookingScreen2 = () => {
    const navigation = useNavigation();
    const Photos = [
        { id: '1', image: 'https://balirescentre.com/wp-content/uploads/2025/12/Kelingking-Beach-Nusa-Penida.webp' },
        { id: '2', image: 'https://www.danflyingsolo.com/wp-content/uploads/2016/10/BaliBeaches.jpg' },
        { id: '3', image: 'https://asiapioneertravel.com/wp-content/uploads/2024/05/best-beach-resorts-in-bali.jpg' },
        { id: '4', image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/22/18/bf/main-pool.jpg?w=900&h=500&s=1' },
    ];

    const route = useRoute();
    const { data } = route.params || {};

    console.log("Received destination data:booking screen 2", data);


    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <View style={{ height: 388, width: 393, top: 40 }}>
                <Image source={data.itemImage || require('../assests/images/booking1.png')} style={{ width: 330, height: 260, borderRadius: 20, top: 20, left: 15 }} />
            </View>
            <View style={{ left: 0, right: 0, bottom: 360, flexDirection: 'row', justifyContent: 'space-between' }}>
                <View>
                    <TouchableOpacity style={{ left: 10 }} onPress={() => navigation.goBack()}>
                        <MaterialIcons name="arrow-back-ios" size={24} color="black" />
                    </TouchableOpacity>
                </View>
                <View>
                    <Text style={{ fontSize: 20, right: 140, fontWeight: 'bold' }}>Details</Text>
                </View>
            </View>
            <View style={{ flexDirection: 'row', paddingHorizontal: 15, right: 10, bottom: 100 }}>
                <View style={{ flexDirection: 'row', paddingHorizontal: 15 }}>
                    <View>
                        <Text style={{ fontSize: 16, left: 5, color: '#0b0d0f', top: 5 }}>Free WiFi</Text>
                    </View>
                    <View>
                        <Text style={{ fontSize: 16, left: 25, color: '#0b0d0f', top: 5 }}>Free Breakfast</Text>
                    </View>
                </View>
                <View style={{ flexDirection: 'row', paddingHorizontal: 15, right: -10, top: 5 }}>
                    <View>
                        <Image source={require('../assests/images/star.png')} style={{ width: 22, height: 22, }} />
                    </View>
                    <View>
                        <Text style={{ fontSize: 10, fontWeight: '500', color: '#606061' }}>Rating</Text>
                        <View style={{ flexDirection: 'row' }}>
                            <Text style={{ fontSize: 10, }}>{data.itemRating || '5.0'}</Text>
                            <Text style={{ fontSize: 10, color: '#606061' }}>(2.9k Reviews)</Text>
                        </View>
                    </View>
                </View>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 15, top: -36 }}>
                <View style={{ width: 150, height: 70, bottom: 50, left: 8 }}>
                    <Text style={{ fontSize: 24 }}>{data.itemTitle || 'Destination Title'}</Text>
                    <Text style={{ fontSize: 24 }}>{data.itemLocation || 'Location'}</Text>
                    <TouchableOpacity>
                        <Text style={{ fontSize: 19, color: '#1b64eb', top: 5 }}>Description</Text>
                    </TouchableOpacity>
                </View>
                <View style={{ height: 70, bottom: 50, right: 8 }}>
                    <Text style={{ fontSize: 24, fontWeight: 'semibold' }}>${data.itemRating ? (data.itemRating * 20).toFixed(0) : '85'}/Day</Text>
                </View>
            </View>

            <Text style={{ paddingHorizontal: 15, top: -36, fontSize: 10, color: 'rgb(96, 96, 97)', left: 10 }}>Each of the 26 houses is a suite with separate living and bedrooms, as well as personal butler, private pool and ocean views. In every house guests can enjoy free wifi, complimentary water, tea, coffee and soft drinks, bottle of champagne on arrival

                <TouchableOpacity>
                    <Text style={{ fontSize: 10, color: '#1b64eb' }}>Read more</Text>
                </TouchableOpacity>
            </Text>
            <View style={{ flexDirection: 'row', bottom: 33 }}>
                <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1b64eb', left: 17 }}>
                    Photos
                </Text>
                <Text style={{ fontSize: 17, fontWeight: 'bold', color: '#1b64eb', left: 220 }}>
                    See all
                </Text>
            </View>
            <View style={{ top: -33, marginHorizontal: 15 }}>
                <FlatList
                    data={Photos}
                    renderItem={({ item }) => (
                        <Image source={{ uri: item.image }} style={{ width: 80, height: 85, borderRadius: 30, marginRight: 10, justifyContent: 'center', alignItems: 'center' }} />
                    )}
                    keyExtractor={(item) => item.id}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                />
            </View>
            <View style={{ height: 1, backgroundColor: '#065bda', top: -24, width: '40%', height: 42, left: 120, borderRadius: 40 }}>
                <TouchableOpacity onPress={() => navigation.navigate('BookingScreen3', { data: data })}>
                    <Text style={{ fontSize: 16, color: '#f7f8f8', textAlign: 'center', top: 10 }}>Book Now</Text>
                </TouchableOpacity>
            </View>
        </View >
    );
};

export default BookingScreen2;