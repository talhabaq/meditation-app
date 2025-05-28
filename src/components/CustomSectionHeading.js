import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import colors from '../constants/colors';

const CustomSectionHeading = ({title, subtitle, style = {}}) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: hp('3%'),
    marginHorizontal: wp(3),
  },
  title: {
    fontSize: wp('6%'),
    color: colors.text,
    fontWeight: '700',
    marginBottom: hp('0.5%'),
  },
  subtitle: {
    fontSize: wp('4%'),
    color: colors.text,
  },
});

export default CustomSectionHeading;
