import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Image,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import SuccessSVG from '../../assets/svgs/Success.svg';
import CustomHeader from '../../components/CustomHeader';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import colors from '../../constants/colors';
import CustomSectionHeading from '../../components/CustomSectionHeading';

const ForgetPassword = ({navigation}) => {
  const [screenIndex, setScreenIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  const handleEmailSubmit = () => {
    // You can validate email here
    setScreenIndex(1);
  };

  const handleResetPassword = () => {
    // You can validate password match here
    setScreenIndex(2);
  };

  const handleSuccessOk = () => {
    navigation.navigate('Login');
  };

  const renderScreen = () => {
    switch (screenIndex) {
      case 0:
        return (
          <>
            <CustomSectionHeading
              title={'Forgotten Password'}
              subtitle={
                'Please enter an email address that you used to create account with so we can send you an email to reset your password.'
              }
              style={{marginTop: hp('5%')}}
            />
            <CustomInput
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <CustomButton
              title="Send email"
              onPress={handleEmailSubmit}
              btnStyle={{marginTop: hp(50)}}
            />
          </>
        );

      case 1:
        return (
          <>
            <CustomSectionHeading
              title={'Create New Password'}
              subtitle={
                'Your new password must be different from your previously used password.'
              }
              style={{marginTop: hp('5%')}}
            />
            <CustomInput
              placeholder="Password"
              value={newPass}
              onChangeText={setNewPass}
              secureTextEntry
              showEyeIcon
            />
            <CustomInput
              placeholder="Confirm Password"
              value={confirmPass}
              onChangeText={setConfirmPass}
              secureTextEntry
              showEyeIcon
            />
            <CustomButton
              title="Reset Password"
              onPress={handleResetPassword}
              btnStyle={{marginTop: hp(45)}}
            />
          </>
        );

      case 2:
        return (
          <View style={styles.centered}>
            <SuccessSVG
              width={wp('100%')}
              height={wp('100%')}
              style={styles.successImage}
            />
            <CustomButton
              title="OK"
              onPress={handleSuccessOk}
              btnStyle={{marginTop: hp(10)}}
            />
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <KeyboardAvoidingView
      style={{flex: 1}}
      behavior={Platform.OS === 'ios' ? 'padding' : null}
      keyboardVerticalOffset={hp('6%')}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView style={styles.container}>
          <CustomHeader />
          {renderScreen()}
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: wp('5%'),
    paddingTop: hp('2%'),
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp('5%'),
  },
  successImage: {
    width: wp('40%'),
    height: wp('40%'),
    marginBottom: hp('4%'),
  },
  successTitle: {
    fontSize: wp('6%'),
    fontWeight: '700',
    color: colors.text,
    marginBottom: hp('1%'),
    textAlign: 'center',
  },
  successText: {
    color: colors.gray,
    fontSize: wp('4%'),
    marginBottom: hp('4%'),
    textAlign: 'center',
    lineHeight: hp('2.8%'),
  },
});

export default ForgetPassword;
