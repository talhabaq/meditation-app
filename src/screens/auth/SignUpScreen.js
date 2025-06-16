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
import CustomInput from '../../components/CustomInput';

import AppleIcon from '../../assets/svgs/AppleIcon.svg';
import GoogleIcon from '../../assets/svgs/GoogleIcon.svg';

const SignUpScreen = ({navigation}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const theme = useSelector(state => state.theme.theme);
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <View style={[styles.container, {backgroundColor: themeColors.bg}]}>
      <CustomHeader title="Sign Up" />
      <View style={{marginTop: hp('5%')}}>
        <CustomButton
          title="Continue with Apple"
          useGradient={false}
          btnStyle={[
            styles.socialBtn,
            {backgroundColor: themeColors.buttongray},
          ]}
          leftIcon={<AppleIcon width={wp('5%')} height={wp('5%')} />}
        />
        <CustomButton
          title="Continue with Google"
          useGradient={false}
          btnStyle={[
            styles.socialBtn,
            {
              marginTop: hp('1.5%'),
              backgroundColor: themeColors.buttongray,
            },
          ]}
          leftIcon={<GoogleIcon width={wp('5%')} height={wp('5%')} />}
        />
      </View>

      <View style={styles.dividerRow}>
        <View style={[styles.line, {backgroundColor: themeColors.gray}]} />
        <Text style={[styles.orText, {color: themeColors.text}]}>
          Or sign up with email
        </Text>
        <View style={[styles.line, {backgroundColor: themeColors.gray}]} />
      </View>

      <View style={{marginTop: hp('2%')}}>
        <CustomInput placeholder="Name" value={name} onChangeText={setName} />
        <CustomInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />
        <CustomInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          showEyeIcon
        />
      </View>

      <CustomButton
        title="Create account"
        onPress={() => navigation.navigate('VerifyAccountScreen')}
        useGradient={true}
        btnStyle={{marginTop: hp('1.5%')}}
      />

      <Text style={[styles.bottomText, {color: themeColors.gray}]}>
        Already have an account?{' '}
        <Text
          style={[
            styles.linkText,
            {
              color: themeColors.primary,
              textDecorationColor: themeColors.greentext,
            },
          ]}
          onPress={() => navigation.navigate('SignInScreen')}>
          Sign In
        </Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp('5%'),
  },
  socialBtn: {
    borderRadius: wp('3%'),
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hp('3%'),
    marginTop: hp('5%'),
  },
  line: {
    flex: 1,
    height: 1,
  },
  orText: {
    marginHorizontal: wp('2%'),
    fontSize: wp('3.5%'),
  },
  bottomText: {
    marginTop: hp('4%'),
    textAlign: 'center',
    fontSize: wp('3.8%'),
  },
  linkText: {
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});

export default SignUpScreen;
