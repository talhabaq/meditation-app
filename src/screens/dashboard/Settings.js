import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useSelector} from 'react-redux';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import ArrowIcon from '../../assets/svgs/ArrowRight.svg';
import CustomButton from '../../components/CustomButton';
import themeColors from '../../constants/colors';

const Settings = ({navigation}) => {
  const theme = useSelector(state => state.theme.theme);
  const colors = themeColors[theme];
  const styles = getStyles(colors);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Settings</Text>

      <View style={styles.subscriptionBox}>
        <View>
          <Text style={styles.subLabel}>Subscription</Text>
          <Text style={styles.subStatus}>Free</Text>
        </View>
        <CustomButton
          title="UPGRADE"
          onPress={() => console.log('Upgrade pressed')}
          btnStyle={styles.upgradeButton}
        />
      </View>

      {[
        {
          label: 'My Account',
          onPress: () => navigation.navigate('MyAccountScreen'),
        },
        {
          label: 'Notifications',
          onPress: () => navigation.navigate('NotificationsScreen'),
        },
        {
          label: 'Goals and programs',
          onPress: () => navigation.navigate('GoalsAndProgramsScreen'),
        },
        {
          label: 'Subscription management',
          onPress: () => navigation.navigate('SubscriptionScreen'),
        },
      ].map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.itemRow}
          onPress={item.onPress}>
          <Text style={styles.itemText}>{item.label}</Text>
          <ArrowIcon width={wp('6%')} height={hp('3%')} />
        </TouchableOpacity>
      ))}

      <View style={styles.divider} />

      <Text style={styles.supportHeading}>Support</Text>

      {[
        {label: 'FAQ', onPress: () => navigation.navigate('FAQ')},
        {
          label: 'Privacy Policy',
          onPress: () => navigation.navigate('PrivacyPolicy'),
        },
        {
          label: 'Terms & Conditions',
          onPress: () => navigation.navigate('TermsAndConditionsScreen'),
        },
      ].map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.itemRow}
          onPress={item.onPress}>
          <Text style={styles.itemText}>{item.label}</Text>
          <ArrowIcon width={wp('6%')} height={hp('3%')} />
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        onPress={() => navigation.navigate('LogoutPopupScreen')}
        style={styles.logoutBtn}>
        <Text style={styles.logoutText}>Log out</Text>
      </TouchableOpacity>
    </View>
  );
};

const getStyles = colors =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.bg,
      padding: wp('5%'),
    },
    heading: {
      fontSize: wp('5.5%'),
      color: colors.text,
      fontWeight: 'bold',
      marginBottom: hp('2%'),
    },
    subscriptionBox: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: colors.buttongray,
      borderRadius: 12,
      padding: wp('4%'),
      marginBottom: hp('3%'),
    },
    subLabel: {
      fontSize: wp('3.2%'),
      color: colors.gray,
    },
    subStatus: {
      fontSize: wp('4.5%'),
      color: colors.text,
      fontWeight: '600',
    },
    upgradeButton: {
      width: wp(40),
      height: hp(6),
      borderRadius: wp(4),
    },
    itemRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: hp('2%'),
    },
    itemText: {
      fontSize: wp('4.2%'),
      color: colors.text,
    },
    divider: {
      height: 1,
      backgroundColor: colors.buttongray,
      marginVertical: hp('2%'),
    },
    supportHeading: {
      fontSize: wp('4.5%'),
      fontWeight: '600',
      color: colors.text,
      marginBottom: hp('1.5%'),
    },
    logoutBtn: {
      marginTop: hp('3%'),
    },
    logoutText: {
      fontSize: wp('4.2%'),
      color: colors.primary,
      fontWeight: '600',
    },
  });

export default Settings;
