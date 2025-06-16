import React, {useState} from 'react';
import {
  View,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  StyleSheet,
  ScrollView,
  Platform,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useSelector} from 'react-redux';
import {lightTheme, darkTheme} from '../../constants/colors';

import SuccessSVG from '../../assets/svgs/Success.svg';
import CustomHeader from '../../components/CustomHeader';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import CustomSectionHeading from '../../components/CustomSectionHeading';

const ForgetPassword = ({navigation}) => {
  const [screenIndex, setScreenIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  const theme = useSelector(state => state.theme.theme);
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  const handleEmailSubmit = () => {
    setScreenIndex(1);
  };

  const handleResetPassword = () => {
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
        <ScrollView
          style={[styles.container, {backgroundColor: themeColors.bg}]}
          contentContainerStyle={{paddingBottom: hp('5%')}}>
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
});

export default ForgetPassword;
