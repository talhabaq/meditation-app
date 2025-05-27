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
import colors from '../../constants/colors';
import CustomHeader from '../../components/CustomHeader';
import CustomSectionHeading from '../../components/CustomSectionHeading';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';

const VerifyEmailScreen = ({navigation}) => {
  const [email, setEmail] = useState('');

  return (
    <KeyboardAvoidingView
      style={{flex: 1}}
      behavior={Platform.OS === 'ios' ? 'padding' : null}
      keyboardVerticalOffset={hp('6%')}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <CustomHeader />

          <ScrollView
            contentContainerStyle={styles.scrollArea}
            keyboardShouldPersistTaps="handled">
            <CustomSectionHeading
              title="Email Address"
              subtitle="We're going to send you an email with a login link."
            />

            <CustomInput
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </ScrollView>

          <View style={styles.buttonWrapper}>
            <CustomButton
              title="Verify"
              onPress={() => navigation.navigate('EmailOTPVerifyScreen')}
            />
          </View>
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
    marginTop: hp('8%'),
  },
  buttonWrapper: {
    marginBottom: hp('4%'),
    alignSelf: 'center',
  },
});

export default VerifyEmailScreen;
