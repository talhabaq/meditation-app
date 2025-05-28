import React from 'react';
import {View, Text, StyleSheet, ImageBackground} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Clock from '../../assets/svgs/Clock.svg';
import Mic from '../../assets/svgs/Mic.svg';
import Star from '../../assets/svgs/Star.svg';
import colors from '../../constants/colors';

const Home = () => {
  return (
    <View style={styles.container}>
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
    </View>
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
  titleSmall: {
    color: colors.text,
    fontSize: wp('4.5%'),
    fontWeight: '600',
  },
  sessionText: {
    color: colors.text,
    fontSize: wp('3.5%'),
  },
});

export default Home;
