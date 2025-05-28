import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import colors from '../../constants/colors';
import CustomHeader from '../../components/CustomHeader';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';

import AppleIcon from '../../assets/svgs/AppleIcon.svg';
import GoogleIcon from '../../assets/svgs/GoogleIcon.svg';
import CustomSectionHeading from '../../components/CustomSectionHeading';

const SignInScreen = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <KeyboardAvoidingView
      style={{flex: 1}}
      behavior={Platform.OS === 'ios' ? 'padding' : null}
      keyboardVerticalOffset={hp('6%')}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <CustomHeader title="Sign In" />

          <ScrollView
            contentContainerStyle={styles.scrollArea}
            keyboardShouldPersistTaps="handled">
            <CustomSectionHeading
              title={'Sign In'}
              subtitle={
                'Use the same method that you created your account with'
              }
            />

            {/* Social Buttons */}
            <CustomButton
              title="Continue with Apple"
              useGradient={false}
              btnStyle={styles.socialBtn}
              leftIcon={<AppleIcon width={wp('5%')} height={wp('5%')} />}
            />
            <CustomButton
              title="Continue with Google"
              useGradient={false}
              btnStyle={[styles.socialBtn, {marginTop: hp('1.5%')}]}
              leftIcon={<GoogleIcon width={wp('5%')} height={wp('5%')} />}
            />

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={styles.line} />
              <Text style={styles.orText}>Or sign up with email</Text>
              <View style={styles.line} />
            </View>

            {/* Email / Password Inputs */}
            <CustomInput
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <CustomInput
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              showEyeIcon
            />

            <CustomButton
              title="Sign in"
              onPress={() => {
                navigation.navigate('Dashboard');
              }}
              btnStyle={{marginTop: hp('1%')}}
            />

            <TouchableOpacity
              onPress={() => navigation.navigate('ForgetPassword')}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>

            <Text style={styles.bottomText}>
              Don’t have an account?{' '}
              <Text
                style={styles.linkText}
                onPress={() => navigation.navigate('SignUpScreen')}>
                Sign Up
              </Text>
            </Text>
          </ScrollView>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: wp('5%'),
  },
  scrollArea: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    marginTop: hp(5),
  },
  subtitle: {
    fontSize: wp('4%'),
    color: colors.gray,
    marginVertical: hp('2%'),
  },
  socialBtn: {
    backgroundColor: '#1D2433',
    width: wp('90%'),
    height: hp('8%'),
    borderRadius: wp('3%'),
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hp('3%'),
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#3B4557',
  },
  orText: {
    color: colors.gray,
    marginHorizontal: wp('2%'),
    fontSize: wp('3.5%'),
  },
  forgotText: {
    color: colors.primary,
    textAlign: 'center',
    marginTop: hp('2%'),
    fontSize: wp('3.8%'),
    textDecorationLine: 'underline',
  },
  bottomText: {
    marginTop: hp('4%'),
    color: colors.gray,
    textAlign: 'center',
    fontSize: wp('3.8%'),
  },
  linkText: {
    color: colors.primary,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});

export default SignInScreen;
