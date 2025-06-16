import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useSelector} from 'react-redux';
import {lightTheme, darkTheme} from '../constants/colors';

const CustomSectionHeading = ({title, subtitle, style = {}}) => {
  const theme = useSelector(state => state.theme.theme);
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.title, {color: themeColors.text}]}>{title}</Text>
      <Text style={[styles.subtitle, {color: themeColors.text}]}>
        {subtitle}
      </Text>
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
    fontWeight: '700',
    marginBottom: hp('0.5%'),
  },
  subtitle: {
    fontSize: wp('4%'),
  },
});

export default CustomSectionHeading;
