import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useSelector} from 'react-redux';
import {lightTheme, darkTheme} from '../../constants/colors';

import CustomHeader from '../../components/CustomHeader';
import CustomSectionHeading from '../../components/CustomSectionHeading';
import CustomPhoneInput from '../../components/CustomPhoneInput';
import CustomButton from '../../components/CustomButton';

const VerifyPhoneScreen = ({navigation}) => {
  const [phone, setPhone] = useState('');

  const theme = useSelector(state => state.theme.theme);
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <KeyboardAvoidingView
      style={{flex: 1}}
      behavior={Platform.OS === 'ios' ? 'padding' : null}
      keyboardVerticalOffset={hp('6%')}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={[styles.container, {backgroundColor: themeColors.bg}]}>
          <CustomHeader />

          <ScrollView
            contentContainerStyle={styles.scrollArea}
            keyboardShouldPersistTaps="handled">
            <CustomSectionHeading
              title="Phone Number"
              subtitle="We’re going to send you a verification code."
            />

            <CustomPhoneInput value={phone} onChangeText={setPhone} />
          </ScrollView>

          <View style={styles.buttonWrapper}>
            <CustomButton
              title="Verify"
              onPress={() => navigation.navigate('SignUpOnboarding')}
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
    paddingHorizontal: wp('5%'),
  },
  scrollArea: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    marginTop: hp(5),
  },
  buttonWrapper: {
    marginBottom: hp('4%'),
    alignSelf: 'center',
  },
});

export default VerifyPhoneScreen;
