import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {useSelector} from 'react-redux';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import CustomHeader from '../../components/CustomHeader';
import themeColors from '../../constants/colors';

const TermsAndConditionsScreen = () => {
  const theme = useSelector(state => state.theme.theme);
  const colors = themeColors[theme];
  const styles = getStyles(colors);

  return (
    <View style={styles.container}>
      <CustomHeader title="Terms and conditions" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>1. Acceptance of Terms</Text>
        <Text style={styles.paragraph}>
          By downloading, installing, accessing, or using [Your Mobile App
          Name], you agree to comply with and be bound by these terms and
          conditions, along with our Privacy Policy. If you do not agree with
          any part of these terms, you may not use our app.
        </Text>

        <Text style={styles.heading}>2. License</Text>
        <Text style={styles.paragraph}>
          We grant you a non-exclusive, non-transferable, limited license to use
          [Your Mobile App Name] solely for your personal, non-commercial
          purposes, subject to these terms and the applicable app store's terms
          of service.
        </Text>

        <Text style={styles.heading}>3. User Account</Text>
        <Text style={styles.paragraph}>
          Some features of [Your Mobile App Name] may require you to create an
          account. You are responsible for maintaining the confidentiality of
          your account information and for all activities that occur under your
          account. You agree to provide accurate, current, and complete
          information during the registration process and to update such
          information to keep it accurate, current, and complete.
        </Text>

        <Text style={styles.heading}>4. Use of the App</Text>
        <Text style={styles.paragraph}>
          You agree to use [Your Mobile App Name] only for lawful purposes and
          in a manner consistent with all applicable local, national, and
          international laws and regulations.
        </Text>
      </ScrollView>
    </View>
  );
};

const getStyles = colors =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.bg,
      paddingHorizontal: wp('5%'),
    },
    scrollContent: {
      paddingBottom: hp('4%'),
      paddingTop: hp('2%'),
    },
    heading: {
      fontSize: wp('4.2%'),
      color: colors.text,
      fontWeight: '600',
      marginTop: hp('2.5%'),
      marginBottom: hp('0.8%'),
    },
    paragraph: {
      fontSize: wp('3.6%'),
      color: colors.gray,
      lineHeight: hp('2.8%'),
    },
  });
export default TermsAndConditionsScreen;
