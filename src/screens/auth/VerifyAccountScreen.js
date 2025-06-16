import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useSelector} from 'react-redux';
import {lightTheme, darkTheme} from '../../constants/colors';

import CustomHeader from '../../components/CustomHeader';
import CustomButton from '../../components/CustomButton';
import CustomSectionHeading from '../../components/CustomSectionHeading';

import EmailIcon from '../../assets/svgs/Email.svg';
import PhoneIcon from '../../assets/svgs/PhoneIcon.svg';

const VerifyAccountScreen = ({navigation}) => {
  const [selected, setSelected] = useState('phone');

  const theme = useSelector(state => state.theme.theme);
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  const OptionBox = ({id, title, subtitle, IconComponent}) => {
    const isActive = selected === id;
    return (
      <TouchableOpacity
        onPress={() => setSelected(id)}
        activeOpacity={0.8}
        style={[
          styles.optionBox,
          {
            backgroundColor: isActive
              ? themeColors.primary
              : themeColors.buttongray,
          },
        ]}>
        <View
          style={[
            styles.iconWrapper,
            {
              backgroundColor: isActive
                ? themeColors.text
                : themeColors.primary,
            },
          ]}>
          <IconComponent
            width={wp('6%')}
            height={wp('6%')}
            color={isActive ? themeColors.bg : themeColors.text}
          />
        </View>
        <View>
          <Text
            style={[
              styles.optionTitle,
              {color: isActive ? themeColors.text : themeColors.text},
            ]}>
            {title}
          </Text>
          <Text
            style={[
              styles.optionSubtitle,
              {color: isActive ? themeColors.text : themeColors.text},
            ]}>
            {subtitle}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, {backgroundColor: themeColors.bg}]}>
      <CustomHeader />
      <View style={{marginTop: hp('8%')}}>
        <CustomSectionHeading
          title="Verify your account"
          subtitle="Choose a method of verification."
        />
      </View>
      <View style={{marginTop: hp('5%')}}>
        <OptionBox
          id="email"
          title="My email address"
          subtitle="Verify with your email"
          IconComponent={EmailIcon}
        />
        <OptionBox
          id="phone"
          title="Phone Number"
          subtitle="Verify with your phone number"
          IconComponent={PhoneIcon}
        />
      </View>
      <CustomButton
        title="Continue"
        onPress={() => {
          if (selected === 'email') navigation.navigate('VerifyEmailScreen');
          else navigation.navigate('VerifyPhoneScreen');
        }}
        btnStyle={{marginTop: hp('38%')}}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp('5%'),
  },
  optionBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('1.5%'),
  },
  iconWrapper: {
    marginRight: wp('4%'),
    borderRadius: wp('3%'),
    padding: wp('2%'),
  },
  optionTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
  },
  optionSubtitle: {
    fontSize: wp('3.5%'),
    marginTop: hp('0.5%'),
  },
});

export default VerifyAccountScreen;
