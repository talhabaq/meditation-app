import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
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

const SignUpScreen = ({navigation}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      <CustomHeader title="Sign Up" />
      <View style={{marginTop: hp('5%')}}>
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
      </View>
      <View style={styles.dividerRow}>
        <View style={styles.line} />
        <Text style={styles.orText}>Or sign up with email</Text>
        <View style={styles.line} />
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
        onPress={() => {
          navigation.navigate('VerifyAccountScreen');
        }}
        useGradient={true}
        btnStyle={{marginTop: hp('1.5%')}}
      />
      <Text style={styles.bottomText}>
        Already have an account?{' '}
        <Text
          style={styles.linkText}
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
    backgroundColor: colors.bg,
    paddingHorizontal: wp('5%'),
  },
  socialBtn: {
    backgroundColor: colors.buttongray,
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
    backgroundColor: '#64748B',
  },
  orText: {
    color: colors.text,
    marginHorizontal: wp('2%'),
    fontSize: wp('3.5%'),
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
    textDecorationColor: colors.greentext,
  },
});

export default SignUpScreen;
