import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, FlatList, TextInput, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  // 🔹 Dummy Data
  const locations = [
    { id: '1', name: 'Abuja', image: 'https://picsum.photos/200/200?1' },
    { id: '2', name: 'New York', image: 'https://picsum.photos/200/200?2' },
    { id: '3', name: 'Sydney', image: 'https://picsum.photos/200/200?3' },
    { id: '4', name: 'Toronto', image: 'https://picsum.photos/200/200?4' },
    { id: '5', name: 'London', image: 'https://picsum.photos/200/200?5' },
  ];

  const destinations = [
    {
      id: '1',
      title: 'The Nautilus',
      location: 'Maldives',
      rating: 4.6,
      image: 'https://lh3.googleusercontent.com/p/AF1QipP_9fwQKQTWKsqLPG_y3mFK6gxJsUnyj6FclCLZ=s680-w680-h510-rw',
      itemImage: require('../assests/images/booking1.png')
    },
    {
      id: '2',
      title: 'Bali Beach Resort',
      location: 'Indonesia',
      rating: 4.8,
      image: 'https://cache.marriott.com/content/dam/marriott-renditions/DPSSW/dpssw-villa-0016-hor-wide.jpg?output-quality=70&interpolation=progressive-bilinear&downsize=*:645',
      itemImage: require('../assests/images/balibeach.png')
    },
    {
      id: '3',
      title: 'Santorini Escape',
      location: 'Greece',
      rating: 4.7,
      image: 'https://static.wixstatic.com/media/81b99f_df5e9da19f464d0bb96bc15670b9d4b1~mv2.jpg/v1/fill/w_980,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/81b99f_df5e9da19f464d0bb96bc15670b9d4b1~mv2.jpg',
      itemImage: require('../assests/images/santorini.png')
    },
    {
      id: '4',
      title: 'Bali Beach Resort',
      location: 'Indonesia',
      rating: 4.8,
      image: 'https://media-cdn.tripadvisor.com/media/photo-s/18/a8/02/f4/anantara-uluwatu-bali.jpg',
      itemImage: require('../assests/images/2onbrd2.png')
    },
    {
      id: '5',
      title: 'Dubai Luxury Stay',
      location: 'UAE',
      rating: 4.5,
      image: 'https://media.cntraveler.com/photos/6424bdcf94f6ca4a2362319f/16:9/w_1280,c_limit/Atlantis%20The%20Royal%20Dubai_cloud22-poolview.jpg',
      itemImage: require('../assests/images/dubai.png')
    },
    {
      id: '6',
      title: 'Paris City Lights',
      location: 'France',
      rating: 4.8,
      image: 'https://divassojourn.com/wp-content/uploads/2025/01/paris-city-lights.jpg',
      itemImage: require('../assests/images/paris.png')
    },
    {
      id: '7',
      title: 'Tokyo Modern Stay',
      location: 'Japan',
      rating: 4.7,
      image: 'https://cdn.cheapoguides.com/wp-content/uploads/sites/2/2019/09/tokyo-station-night-iStock-kokouu-1024x600.jpg',
      itemImage: require('../assests/images/tokyo.png')
    },
    {
      id: '8',
      title: 'New York Skyline',
      location: 'USA',
      rating: 4.6,
      image: 'https://lh3.googleusercontent.com/proxy/SqmrJ2iE3LSSrplH8l0Jw8djsSM9cGw_U6G8NQ0RuU3_Uvgl7akQfOHz61fMX8lQuoVh3qkGtNZw0KrN5QZDp7uWhyTEjaI583WJ3THs6u-_TgtqE0beJpMFDToCBFMttREu_2XnaJNUoQ-M5tnzmuHtlF-NnLPB09Uq2Q=s680-w680-h510-rw',
      itemImage: require('../assests/images/neyy.png')
    },
  ];
  const categories = [
    { id: '1', name: 'Beach' },
    { id: '2', name: 'Mountain' },
  ];

  // 🔹 Render Items
  const renderLocation = ({ item }) => (
    <View style={styles.locationItem}>
      <Image source={{ uri: item.image }} style={styles.locationImage} />
      <Text style={styles.locationText}>{item.name}</Text>
    </View>
  );

  const renderDestination = ({ item }) => (
    <TouchableOpacity onPress={() => navigation.navigate('BookingScreen1', { itemId: item.id, itemTitle: item.title, itemLocation: item.location, itemRating: item.rating, itemImage: item.itemImage })}>
      <View style={styles.card}>
        <Image source={{ uri: item.image }} style={styles.cardImage} />
        <View style={styles.cardOverlay}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardSub}>{item.location}</Text>
          <Text style={styles.rating}> {item.rating}</Text>
        </View>

      </View>
    </TouchableOpacity>
  );
  const renderCategory = ({ item }) => (
    <TouchableOpacity style={styles.categoryBtn}>
      <Text style={styles.categoryText}>{item.name}</Text>
    </TouchableOpacity>
  );

  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', flex: 1, marginTop: 65 }}>
        <TouchableOpacity onPress={() => navigation.navigate('ProfileStack')} style={{ borderRadius: 100, overflow: 'hidden', marginLeft: 15, borderWidth: 1, borderColor: 'black', width: 50, height: 50, }}>
          <Image source={require('../assests/images/profile.png')} style={{ width: 50, height: 50 }} />
        </TouchableOpacity>
        <Text style={{ marginLeft: 17, fontSize: 20, fontWeight: 'bold', marginTop: 7 }}>Hi,Welcome</Text>

        <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={{ borderRadius: 100, overflow: 'hidden', marginTop: 5, marginLeft: 90, borderWidth: 1, width: 27, height: 27, }}>
          <MaterialIcons name="settings" size={24} color="black" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Notification')} style={{ borderRadius: 100, overflow: 'hidden', marginTop: 5, marginLeft: 10, borderWidth: 1, width: 27, height: 27, }}>
          <MaterialIcons name="notifications-none" size={24} color="black" />
        </TouchableOpacity>
      </View>
      <ScrollView style={{ padding: 12, marginTop: 18 }} showsVerticalScrollIndicator={false}>

        <Text style={styles.title}>
          Explore Amazing{'\n'}
          <Text style={{ color: '#007BFF' }}>Destinations!</Text>
        </Text>

        {/* 🔹 Search */}
        <TextInput
          placeholder="Search"
          style={styles.search}
        />

        {/* 🔹 Locations */}
        <Text style={styles.sectionTitle}>Where would you like to visit?</Text>

        <FlatList
          data={locations}
          renderItem={renderLocation}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
        />

        {/* 🔹 Popular Destinations */}
        <View style={styles.row}>s
          <Text style={styles.sectionTitle}>Popular Destinations</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>

        <FlatList
          data={destinations}
          renderItem={renderDestination}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
        />


        {/* 🔹 Categories */}
        <View style={styles.row}>
          <Text style={styles.sectionTitle}>Choose Category</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>

        <FlatList
          data={categories}
          renderItem={renderCategory}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
        />

      </ScrollView>

    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  search: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 45,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },

  locationItem: {
    alignItems: 'center',
    marginRight: 15,
  },

  locationImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },

  locationText: {
    marginTop: 5,
    fontSize: 12,
  },

  card: {
    width: 250,
    height: 160,
    marginRight: 15,
    borderRadius: 15,
    overflow: 'hidden',
  },

  cardImage: {
    width: '100%',
    height: '100%',
  },

  cardOverlay: {
    position: 'absolute',
    bottom: 10,
    left: 10,
  },

  cardTitle: {
    color: '#fff',
    fontWeight: 'bold',
  },

  cardSub: {
    color: '#fff',
    fontSize: 12,
  },

  rating: {
    color: '#fff',
    fontSize: 12,
  },

  categoryBtn: {
    borderWidth: 1,
    borderColor: '#007BFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    marginRight: 10,
  },

  categoryText: {
    color: '#007BFF',
    fontWeight: '500',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },

  seeAll: {
    color: '#007BFF',
  },
});
// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const HomeScreen = () => {
//   return (
//     <View>
//       <Text>HomeScreen</Text>
//     </View>
//   )
// }

// export default HomeScreen

// const styles = StyleSheet.create({})