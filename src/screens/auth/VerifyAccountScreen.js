import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomHeader from '../../components/CustomHeader';
import CustomButton from '../../components/CustomButton';
import CustomSectionHeading from '../../components/CustomSectionHeading';
import colors from '../../constants/colors';

import EmailIcon from '../../assets/svgs/Email.svg';
import PhoneIcon from '../../assets/svgs/PhoneIcon.svg';

const VerifyAccountScreen = ({navigation}) => {
  const [selected, setSelected] = useState('phone');

  const OptionBox = ({id, title, subtitle, IconComponent}) => {
    const isActive = selected === id;
    return (
      <TouchableOpacity
        onPress={() => setSelected(id)}
        activeOpacity={0.8}
        style={[
          styles.optionBox,
          isActive ? styles.optionBoxActive : styles.optionBoxInactive,
        ]}>
        <View style={styles.iconWrapper}>
          <IconComponent
            width={wp('6%')}
            height={wp('6%')}
            color={isActive ? colors.text : colors.primary}
          />
        </View>
        <View>
          <Text style={[styles.optionTitle, isActive && {color: colors.text}]}>
            {title}
          </Text>
          <Text
            style={[styles.optionSubtitle, isActive && {color: colors.text}]}>
            {subtitle}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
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
    backgroundColor: colors.bg,
    paddingHorizontal: wp('5%'),
  },
  optionBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('1.5%'),
  },
  optionBoxInactive: {
    backgroundColor: colors.buttongray,
  },
  optionBoxActive: {
    backgroundColor: colors.primary,
  },
  iconWrapper: {
    marginRight: wp('4%'),
    backgroundColor: colors.text,
    borderRadius: wp('3%'),
    padding: wp('2%'),
  },
  optionTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
    color: colors.text,
  },
  optionSubtitle: {
    fontSize: wp('3.5%'),
    color: colors.text,
    marginTop: hp('0.5%'),
  },
});

export default VerifyAccountScreen;
