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
            <Text style={styles.title}>Forgotten Password</Text>
            <Text style={styles.desc}>
              Please enter an email address that you used to create account with
              so we can send you an email to reset your password.
            </Text>
            <CustomInput
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <CustomButton title="Send email" onPress={handleEmailSubmit} />
          </>
        );

      case 1:
        return (
          <>
            <Text style={styles.title}>Create New Password</Text>
            <Text style={styles.desc}>
              Your new password must be different from your previously used
              password.
            </Text>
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
            />
          </>
        );

      case 2:
        return (
          <View style={styles.centered}>
            <SuccessSVG
              width={wp('40%')}
              height={wp('40%')}
              style={styles.successImage}
            />
            <CustomButton title="OK" onPress={handleSuccessOk} />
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
        <View style={styles.container}>
          <CustomHeader />
          {renderScreen()}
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
    paddingTop: hp('2%'),
  },
  title: {
    fontSize: wp('6%'),
    fontWeight: '700',
    color: colors.text,
    marginBottom: hp('1.5%'),
  },
  desc: {
    color: colors.gray,
    fontSize: wp('4%'),
    marginBottom: hp('3%'),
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
