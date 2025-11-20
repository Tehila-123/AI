import { Feather, MaterialIcons as Icon } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface IconContainerProps {
  children: React.ReactNode;
  backgroundColor: string;
}

const IconContainer = ({ children, backgroundColor }: IconContainerProps) => (
  <View style={[styles.iconContainer, { backgroundColor }]}>
    {children}
  </View>
);

export default function HomeScreen() {
  const router = useRouter();
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainerWrapper}>
          <View style={styles.logoContainer}>
            <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
            <Text style={styles.logoText}>Cooper 1.7</Text>
            <Icon name="arrow-drop-down" size={24} color="#777" />
          </View>
        </View>
        <View style={styles.profileCircle}>
          <Image
            source={require('../../assets/images/profile_pic.png')}
            style={styles.profileImage}
          />
        </View>
      </View>

      {/* Greeting */}
      <View style={styles.greeting}>
        <Text style={styles.helloText}>Hello James</Text>
        <Text style={styles.subText}>Make your day easy with us</Text>
      </View>

      {/* Action Cards */}
      <View style={styles.cardContainer}>
        {/* Talk with Cooper Card */}
        <TouchableOpacity style={[styles.card, styles.purpleCard, styles.talkCard]}
          onPress={() => router.push({ pathname: '/subscription', params: { styleMode: 'active' } })}>
          {/* Microphone in top-left corner */}
          <Icon name="mic" size={28} color="#000" style={styles.micTopLeft} />

          {/* Card content */}
          <View style={styles.talkTextContainer}>
            <Text style={styles.cardTitle}>Talk with Cooper</Text>
            <Text style={styles.cardSub}>Let's try it now</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.rightColumn}>
          {/* NEW BADGE: Moved right above the New Chat container */}
          <Text style={[styles.newBadge, styles.newBadgeAbove]}>New</Text>
          <TouchableOpacity style={[styles.card, styles.yellowCard]}
            onPress={() => router.push({ pathname: '/chat', params: { styleMode: 'active' } })}>
            <Icon name="message" size={30} color="#000" style={styles.messageIcon} />
            <Text style={styles.cardTitle}>New chat</Text>
          </TouchableOpacity>


          <TouchableOpacity style={[styles.card, styles.blackCard, styles.seachCard]}>
            <Icon name="image" size={26} color="#fff" style={{ alignSelf: 'flex-start', marginBottom: 8 }} />
            <Text style={[styles.cardTitle, { color: '#fff', fontWeight: '400' }]}>Search by image</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Recent Search */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent Search</Text>
        <Text style={styles.seeAll}>See All</Text>
      </View>

      <View style={styles.searchList}>
        {/* Updated search list data with specific Feather icons and colors */}
        {[
          { text: 'What is a wild animal?', icon: 'mic', iconSet: Feather, backgroundColor: '#e8ddff' }, // Purple - Mic
          { text: 'Scanning images', icon: 'image', iconSet: Feather, backgroundColor: '#2b2a33', color: '#fff' }, // Dark/Black - Square/Scan (using square as a placeholder for a complex scan icon)
          { text: 'Analysis my dribble shot', icon: 'message-circle', iconSet: Feather, backgroundColor: '#fff1c9' }, // Yellow - Chat Bubble
          { text: 'How show the prototype figma', icon: 'mic', iconSet: Feather, backgroundColor: '#e8ddff' }, // Purple - Mic
        ].map(
          (item, index) => (
            <View key={index} style={styles.searchItem}>
              <View style={styles.searchLeft}>
                {/* Use the new IconContainer for styling */}
                <IconContainer backgroundColor={item.backgroundColor}>
                  {/* Use the Feather icon set and dynamic color */}
                  <item.iconSet name={item.icon as any} size={22} color={item.color || '#000'} />
                </IconContainer>
                <Text style={styles.searchText}>{item.text}</Text>
              </View>
              <Text style={styles.dots}>...</Text>
            </View>
          )
        )}
      </View>
    </ScrollView>
  );
}

// ---


const styles = StyleSheet.create({
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
  searchLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  // New style for the icon background
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  container: {
    flex: 1,
    backgroundColor: '#faf9ff',
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  messageIcon: {
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoContainerWrapper: {
    backgroundColor: '#d9d9d9',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignSelf: 'flex-start',
    marginRight: 10,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 28,
    height: 28,
    marginRight: 8,
  },
  logoText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#555',
    marginRight: 5,
  },
  rightColumn: {
    justifyContent: 'flex-start',
    width: '48%',
    position: 'relative', // IMPORTANT: To anchor the absolute badge position
  },
  profileCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#d9d9d9',
  },
  greeting: {
    marginTop: 25,
  },
  helloText: {
    fontSize: 26,
    fontWeight: '700',
    color: '#222',
  },
  subText: {
    color: '#777',
    marginTop: 4,
  },
  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 25,
  },
  card: {
    width: '48%',
    height: 130,
    borderRadius: 20,
    padding: 15,
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  purpleCard: {
    backgroundColor: '#e8ddff',
  },
  talkCard: {
    position: 'relative',
    width: '48%', // Adjusted for layout
    height: 210, // Adjusted for layout
    marginBottom: 15,
  },
  micTopLeft: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 8,
    elevation: 3,
  },
  talkTextContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    marginTop: 30,
  },
  yellowCard: {
    backgroundColor: '#fff1c9',
    width: '100%',
    height: 100,
    justifyContent: 'center',
  },
  blackCard: {
    backgroundColor: '#1a1a1a',
  },
  seachCard: {
    height: 100,
    width: '100%',
    marginTop: 10,
    alignItems: 'flex-start',
    borderRadius: 20,
  },
  newBadge: {
    backgroundColor: '#ff4d4d',
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    borderRadius: 10,
    paddingVertical: 2,
    paddingHorizontal: 6,
    zIndex: 1, // Ensure it's rendered above the card
  },
  // Style for the badge position ABOVE the card
  newBadgeAbove: {
    position: 'absolute',
    top: -10, // Adjust this value to set the distance above the card
    right: 10,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#333',
  },
  cardSub: {
    fontSize: 13,
    color: '#555',
    marginTop: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  seeAll: {
    color: '#7b61ff',
    fontWeight: '500',
  },
  searchList: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 10,
  },
  searchItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ddd',
  },
  searchText: {
    fontSize: 15,
    color: '#333',
  },
  dots: {
    fontSize: 18,
    color: '#999',
  },
});