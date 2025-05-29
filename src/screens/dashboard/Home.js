import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Clock from '../../assets/svgs/Clock.svg';
import Mic from '../../assets/svgs/Mic.svg';
import Star from '../../assets/svgs/Star.svg';
import colors from '../../constants/colors';
import MicOff from '../../assets/svgs/MicOff.svg';
// Trending data
const trendingData = [
  {
    id: 1,
    title: 'On the Beach',
    level: 'Beginner',
    time: '25 min',
    image: require('../../assets/images/beach.png'),
  },
  {
    id: 2,
    title: 'Jungle Waterfall',
    level: 'Advanced',
    time: '25 min',
    image: require('../../assets/images/bg1.png'),
  },
  {
    id: 3,
    title: 'Forest Vibes',
    level: 'Intermediate',
    time: '25 min',
    image: require('../../assets/images/gentle_rain.png'),
  },
];

// Rain and Storm data
const rainData = [
  {
    id: 1,
    title: 'Gentle Rain',
    time: '25 min',
    image: require('../../assets/images/gentle_rain.png'),
  },
  {
    id: 2,
    title: 'Heavy Rain',
    time: '25 min',
    image: require('../../assets/images/heavy_rain.png'),
  },
  {
    id: 3,
    title: 'Thunder Storm',
    time: '25 min',
    image: require('../../assets/images/thunder.png'),
  },
];
const meditationTypes = [
  {
    id: 1,
    title: 'Relax',
    subtitle: '54 items',
    image: require('../../assets/images/relax.png'),
  },
  {
    id: 2,
    title: 'Focus',
    subtitle: '28 practices',
    image: require('../../assets/images/focus.png'),
  },
  {
    id: 3,
    title: 'Sleep',
    subtitle: '36 sounds',
    image: require('../../assets/images/sleep.png'),
  },
];
const breathingData = [
  {
    id: 1,
    title: 'Lion’s breath',
    guided: true,
    time: '02:27 min',
    level: 'Beginner',
    image: require('../../assets/images/lion_breath.png'),
  },
  {
    id: 2,
    title: 'Sitali breath',
    guided: true,
    time: '11 min',
    level: 'Beginner',
    image: require('../../assets/images/sitali.png'),
  },
  {
    id: 3,
    title: 'Diaphragmatic breathing',
    guided: false,
    time: '02:00 min',
    level: 'Intermediate',
    image: require('../../assets/images/diaphragmatic.png'),
  },
];

const Home = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Suggested for you...</Text>

      {/* Card 1 */}
      <ImageBackground
        source={require('../../assets/images/bg1.png')}
        style={styles.card}
        imageStyle={styles.imageStyle}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>Beginner</Text>
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.title}>Wondering mind</Text>
          <View style={styles.iconRow}>
            <Mic width={wp('4%')} height={wp('4%')} />
            <Text style={styles.iconText}>Guided</Text>
            <Clock
              width={wp('4%')}
              height={wp('4%')}
              style={styles.clockIcon}
            />
            <Text style={styles.iconText}>12 min</Text>
          </View>
          <View style={styles.rating}>
            <Star width={wp('4.5%')} height={wp('4.5%')} />
            <Text style={styles.ratingText}>4.8</Text>
          </View>
        </View>
      </ImageBackground>

      {/* Card 2 */}
      <ImageBackground
        source={require('../../assets/images/bg2.png')}
        style={styles.cardSmall}
        imageStyle={styles.imageStyle}>
        <View style={styles.cardRow}>
          <Text style={styles.titleSmall}>Focus</Text>
          <Text style={styles.sessionText}>12 session</Text>
        </View>
      </ImageBackground>

      {/* Trending Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.header}>Trending</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {trendingData.map(item => (
            <ImageBackground
              key={item.id}
              source={item.image}
              style={styles.trendCard}
              imageStyle={styles.imageStyle}>
              <View style={styles.tag}>
                <Text style={styles.tagText}>{item.level}</Text>
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.title}>{item.title}</Text>
                <View style={styles.iconRow}>
                  <Mic width={wp('4%')} height={wp('4%')} />
                  <Text style={styles.iconText}>Guided</Text>
                  <Clock
                    width={wp('4%')}
                    height={wp('4%')}
                    style={styles.clockIcon}
                  />
                  <Text style={styles.iconText}>{item.time}</Text>
                </View>
              </View>
            </ImageBackground>
          ))}
        </ScrollView>
      </View>

      {/* Rain and Storm Sounds Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.header}>Rain and Storm Sounds</Text>
          <Text style={styles.viewAll}>24 sessions</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {rainData.map(item => (
            <ImageBackground
              key={item.id}
              source={item.image}
              style={styles.stormCard}
              imageStyle={styles.imageStyle}>
              <View style={[styles.cardContent, {right: wp('4%')}]}>
                <Text style={styles.titleSmall}>{item.title}</Text>
                <View style={styles.iconRow}>
                  <Mic width={wp('4%')} height={wp('4%')} />
                  <Text style={styles.iconText}>Unguided</Text>
                  <Clock
                    width={wp('4%')}
                    height={wp('4%')}
                    style={styles.clockIcon}
                  />
                  <Text style={styles.iconText}>{item.time}</Text>
                </View>
              </View>
            </ImageBackground>
          ))}
        </ScrollView>
      </View>
      {/* Explore Meditation Types Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.header}>Explore Meditation Types</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {meditationTypes.map(item => (
            <ImageBackground
              key={item.id}
              source={item.image}
              style={styles.meditationCard}
              imageStyle={styles.imageStyle}>
              <View style={styles.meditationContent}>
                <Text style={styles.titleSmall}>{item.title}</Text>
                <Text style={styles.sessionText}>{item.subtitle}</Text>
              </View>
            </ImageBackground>
          ))}
        </ScrollView>
      </View>
      {/* Breathing Sessions */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.header}>Breathing Sessions</Text>
        </View>

        {breathingData.map(item => (
          <View key={item.id} style={styles.breathingRow}>
            <ImageBackground
              source={item.image}
              style={styles.breathingImage}
              imageStyle={styles.imageStyle}
            />
            <View style={styles.breathingContent}>
              <Text style={styles.titleSmall}>{item.title}</Text>
              <View style={styles.iconRow}>
                {item.guided ? (
                  <Mic
                    width={wp('4%')}
                    height={wp('4%')}
                    fill={colors.primary}
                  />
                ) : (
                  <MicOff
                    width={wp('4%')}
                    height={wp('4%')}
                    fill={colors.buttongray}
                  />
                )}

                <Text
                  style={[
                    styles.iconText,
                    {color: item.guided ? colors.primary : colors.buttongray},
                  ]}>
                  {item.guided ? 'Guided' : 'Un-guided'}
                </Text>
                <Clock
                  width={wp('4%')}
                  height={wp('4%')}
                  fill={item.guided ? colors.primary : colors.buttongray}
                  style={styles.clockIcon}
                />
                <Text
                  style={[
                    styles.iconText,
                    {color: item.guided ? colors.primary : colors.buttongray},
                  ]}>
                  {item.time}
                </Text>
              </View>
              <Text style={styles.levelText}>{item.level}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    color: colors.text,
    fontSize: wp('5.5%'),
    fontWeight: '600',
    marginTop: hp('3%'),
    marginLeft: wp('5%'),
    marginBottom: hp('2%'),
  },
  card: {
    width: wp('90%'),
    height: hp('25%'),
    borderRadius: wp('4%'),
    overflow: 'hidden',
    marginBottom: hp('2%'),
    justifyContent: 'flex-end',
    alignSelf: 'center',
    paddingBottom: hp('2%'),
  },
  cardContent: {
    paddingHorizontal: wp('4%'),
    paddingTop: hp('1.5%'),
    paddingBottom: hp('0.5%'),
  },
  cardSmall: {
    width: wp('90%'),
    height: hp('12%'),
    borderRadius: wp('4%'),
    overflow: 'hidden',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  imageStyle: {
    resizeMode: 'cover',
  },
  tag: {
    backgroundColor: '#FFFFFF66',
    paddingHorizontal: wp('3%'),
    paddingVertical: wp('1%'),
    borderRadius: wp('2%'),
    position: 'absolute',
    top: hp('2%'),
    left: wp('5%'),
  },
  tagText: {
    color: colors.text,
    fontSize: wp('3.2%'),
    fontWeight: '500',
  },
  title: {
    color: colors.text,
    fontSize: wp('5%'),
    fontWeight: '600',
    marginBottom: hp('1%'),
  },
  titleSmall: {
    color: colors.text,
    fontSize: wp('4.2%'),
    fontWeight: '600',
    marginBottom: hp('1%'),
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('1%'),
  },
  clockIcon: {
    marginLeft: wp('3%'),
    marginRight: wp('1%'),
  },
  iconText: {
    color: colors.text,
    fontSize: wp('3.5%'),
    marginRight: wp('2%'),
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A80',
    borderRadius: wp('2%'),
    alignSelf: 'flex-end',
    paddingHorizontal: wp('2.5%'),
    paddingVertical: wp('1%'),
  },
  ratingText: {
    color: colors.text,
    marginLeft: wp('1%'),
    fontWeight: '500',
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp('4%'),
    alignItems: 'center',
  },
  sessionText: {
    color: colors.text,
    fontSize: wp('3.5%'),
  },
  section: {
    marginTop: hp('2%'),
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: wp('5%'),
    marginBottom: hp('1.5%'),
  },
  viewAll: {
    color: '#5EEAD4',
    fontSize: wp('3.8%'),
    fontWeight: '500',
  },
  trendCard: {
    width: wp('60%'),
    height: hp('25%'),
    borderRadius: wp('4%'),
    overflow: 'hidden',
    marginRight: wp('4%'),
    justifyContent: 'flex-end',
    marginLeft: wp('5%'),
    paddingBottom: hp('2%'),
  },
  stormCard: {
    width: wp('45%'),
    height: hp('20%'),
    borderRadius: wp('4%'),
    overflow: 'hidden',
    marginLeft: wp('5%'),
    marginRight: wp('4%'),
    justifyContent: 'flex-end',
    padding: wp('3%'),
    marginBottom: hp(5),
  },
  meditationCard: {
    width: wp('45%'),
    height: wp('45%'), // square card
    borderRadius: wp('4%'),
    overflow: 'hidden',
    marginLeft: wp('5%'),
    marginRight: wp('3%'),
    justifyContent: 'flex-end',
    marginBottom: hp('3%'),
  },
  meditationContent: {
    paddingHorizontal: wp('3%'),
    paddingBottom: wp('3%'),
  },
  breathingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: wp('5%'),
    marginBottom: hp('2.5%'),
  },
  breathingImage: {
    width: wp('18%'),
    height: wp('18%'),
    borderRadius: wp('4%'),
    overflow: 'hidden',
    marginRight: wp('4%'),
  },
  breathingContent: {
    flex: 1,
  },
  levelText: {
    color: colors.text,
    fontSize: wp('3.4%'),
    marginTop: hp('0.5%'),
    opacity: 0.8,
  },
});

export default Home;
