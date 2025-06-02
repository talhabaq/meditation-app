import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import {useNavigation} from '@react-navigation/native';
import CustomButton from '../../components/CustomButton';
import colors from '../../constants/colors';

const LogoutPopupScreen = () => {
  const navigation = useNavigation();

  const handleLogout = () => {
    console.log('User logged out');
    navigation.replace('Login'); 
  }

  return (
    <View style={styles.container}>
      <View style={styles.popup}>
        <Text style={styles.title}>Log out</Text>
        <Text style={styles.subtitle}>Are you sure you want to log out?</Text>

        <View style={styles.buttonRow}>
          <CustomButton
            title="Cancel"
            onPress={() => navigation.goBack()}
            btnStyle={styles.cancelBtn}
          />
          <CustomButton
            title="Logout"
            onPress={handleLogout}
            btnStyle={styles.logoutBtn}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121826CC', // semi-transparent overlay
    marginTop: hp(77),
  },
  popup: {
    width: '100%',
    backgroundColor: '#0B1120',
    borderRadius: wp('5%'),
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('6%'),
    alignItems: 'center',
  },
  title: {
    fontSize: wp('5%'),
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: hp('1%'),
  },
  subtitle: {
    fontSize: wp('3.8%'),
    color: colors.gray,
    textAlign: 'center',
    marginBottom: hp('3%'),
  },
  buttonRow: {
    flexDirection: 'row',
    gap: wp('4%'),
    width: '100%',
    justifyContent: 'space-between',
  },
  cancelBtn: {
    width: wp(38),
  },
  logoutBtn: {
    width: wp(38),
  },
});

export default LogoutPopupScreen;
