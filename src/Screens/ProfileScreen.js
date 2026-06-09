import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

const ProfileScreen = ({ navigation }) => {

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', marginTop: 50 }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={{ fontSize: 24, fontWeight: 'bold' }}>{"<"}</Text>
        </TouchableOpacity>
        <Text style={{ fontSize: 20, fontWeight: 'bold', marginLeft: 45 }}>{" Add Profile Picture"}</Text>
        <Text style={{ fontSize: 20, fontWeight: 'bold', marginLeft: 65 }}>{"skip"}</Text>
      </View>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
