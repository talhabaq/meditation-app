import React, {useState, useRef} from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomButton from '../../components/CustomButton';
import colors from '../../constants/colors';

import StressLessSvg from '../../assets/svgs/StressLess.svg';
import RelaxMoreSvg from '../../assets/svgs/RelaxMore.svg';
import SleepLongerSvg from '../../assets/svgs/SleepLonger.svg';
import LiveBetterSvg from '../../assets/svgs/LiveBetter.svg';

const onboardingData = [
  {
    id: '1',
    Svg: StressLessSvg,
    title: 'STRESS LESS.',
    description: 'Make mindfulness a daily habit and be kind to your mind.',
  },
  {
    id: '2',
    Svg: RelaxMoreSvg,
    title: 'RELAX MORE.',
    description: 'Unwind and find serenity in a guided meditation sessions.',
  },
  {
    id: '3',
    Svg: SleepLongerSvg,
    title: 'SLEEP LONGER.',
    description: 'Calm racing mind and prepare your body for deep sleep.',
  },
  {
    id: '4',
    Svg: LiveBetterSvg,
    title: 'LIVE BETTER.',
    description: 'Invest in personal sense of inner peace and balance.',
  },
];

const OnboardingScreen = ({navigation}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current.scrollToIndex({index: currentIndex + 1});
      setCurrentIndex(currentIndex + 1);
    } else {
      navigation.navigate('TermsScreen');
    }
  };

  const renderItem = ({item}) => (
    <View style={styles.slide}>
      <View
        style={{
          width: wp('90%'),
          height: hp('55%'),
          borderRadius: wp(5),
          overflow: 'hidden',
        }}>
        <item.Svg
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid slice"
        />
      </View>

      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.desc}>{item.description}</Text>
    </View>
  );

  const renderPagination = () => (
    <View style={styles.pagination}>
      {onboardingData.map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            {
              backgroundColor:
                currentIndex === index ? colors.primary : colors.gray,
              width: currentIndex === index ? wp('6%') : wp('2.5%'),
            },
          ]}
        />
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={onboardingData}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={e => {
          const index = Math.round(e.nativeEvent.contentOffset.x / wp('100%'));
          setCurrentIndex(index);
        }}
        keyExtractor={item => item.id}
      />

      {renderPagination()}

      <View style={styles.footer}>
        <CustomButton
          title={
            currentIndex === onboardingData.length - 1 ? "Let's begin" : 'Next'
          }
          onPress={handleNext}
        />
        <TouchableOpacity onPress={() => navigation.navigate('SignInScreen')}>
          <Text style={styles.signin}>Sign in</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  slide: {
    width: wp('100%'),
    alignItems: 'center',
    paddingTop: hp('5%'),
    paddingHorizontal: wp('5%'),
  },
  title: {
    fontSize: wp('5.5%'),
    fontWeight: 'bold',
    color: colors.text,
    marginTop: hp('4%'),
    textAlign: 'center',
  },
  desc: {
    fontSize: wp('4%'),
    color: colors.text,
    marginTop: hp('1%'),
    textAlign: 'center',
    width: wp(60),
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: hp('1%'),
  },
  dot: {
    width: wp('2.5%'),
    height: wp('2.5%'),
    borderRadius: wp('2%'),
    marginHorizontal: wp('1%'),
  },
  footer: {
    alignItems: 'center',
    paddingVertical: hp('5%'),
  },
  signin: {
    color: colors.text,
    fontSize: wp('4%'),
    textDecorationColor: colors.text,
    textDecorationStyle: 'solid',
    textDecorationLine: 'underline',
    padding: hp(1),
  },
});

export default OnboardingScreen;
