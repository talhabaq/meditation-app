import React, {useState} from 'react';
import {View, Text, StyleSheet, Linking} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useSelector} from 'react-redux';
import {lightTheme, darkTheme} from '../../constants/colors';

import CustomHeader from '../../components/CustomHeader';
import CustomButton from '../../components/CustomButton';
import CustomCheckItem from '../../components/CustomCheckItem';

const TermsScreen = ({navigation}) => {
  const [checks, setChecks] = useState([true, true, false]);

  const theme = useSelector(state => state.theme.theme);
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  const toggleCheck = index => {
    const updated = [...checks];
    updated[index] = !updated[index];
    setChecks(updated);
  };

  const acceptAll = () => {
    setChecks([true, true, true]);
  };

  return (
    <View style={[styles.container, {backgroundColor: themeColors.bg}]}>
      <CustomHeader />

      <Text style={[styles.heading, {color: themeColors.text}]}>
        Let’s get you started!
      </Text>

      <View style={{marginTop: hp(5)}}>
        <CustomCheckItem checked={checks[0]} onPress={() => toggleCheck(0)}>
          I agree to{' '}
          <Text
            style={[styles.link, {color: themeColors.greentext}]}
            onPress={() => Linking.openURL('#')}>
            Privacy Policy
          </Text>{' '}
          and{' '}
          <Text
            style={[styles.link, {color: themeColors.greentext}]}
            onPress={() => Linking.openURL('#')}>
            Terms of Use
          </Text>
          .
        </CustomCheckItem>

        <CustomCheckItem checked={checks[1]} onPress={() => toggleCheck(1)}>
          I agree to processing of my personal health data for providing me app
          functions. See more in{' '}
          <Text
            style={[styles.link, {color: themeColors.greentext}]}
            onPress={() => Linking.openURL('#')}>
            Privacy Policy
          </Text>
          .
        </CustomCheckItem>

        <CustomCheckItem checked={checks[2]} onPress={() => toggleCheck(2)}>
          I agree that may use my personal data to send me product or service
          offerings via app or email.*
        </CustomCheckItem>
      </View>

      <CustomButton
        title="Accept all"
        onPress={acceptAll}
        btnStyle={{marginTop: hp('5%')}}
      />
      <CustomButton
        title="Next"
        onPress={() => navigation.navigate('PreSignInScreen')}
        useGradient={false}
        btnStyle={{
          marginTop: hp('1.5%'),
          backgroundColor: themeColors.buttongray,
        }}
      />

      <Text style={[styles.footer, {color: themeColors.text}]}>
        *You can withdraw your consent anytime by contacting us at{' '}
        <Text
          style={[styles.link, {color: themeColors.greentext}]}
          onPress={() => Linking.openURL('mailto:support@support.com')}>
          support@support.com
        </Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp('5%'),
    paddingTop: hp('3%'),
  },
  heading: {
    fontSize: wp('5.5%'),
    fontWeight: '700',
    marginBottom: hp('4%'),
    marginTop: hp('5%'),
  },
  link: {
    textDecorationLine: 'underline',
  },
  footer: {
    fontSize: wp('3.4%'),
    marginTop: hp('4%'),
    textAlign: 'center',
    paddingHorizontal: wp('5%'),
  },
});

export default TermsScreen;
