import React from 'react';
import {TouchableOpacity, View, Text, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useSelector} from 'react-redux';
import {lightTheme, darkTheme} from '../constants/colors';

import CheckOn from '../assets/svgs/CheckOn.svg';
import CheckOff from '../assets/svgs/CheckOff.svg';

const CustomCheckItem = ({checked, onPress, children}) => {
  const theme = useSelector(state => state.theme.theme);
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.row, checked && {backgroundColor: themeColors.selected}]}
      activeOpacity={0.7}>
      <View style={styles.icon}>
        {checked ? (
          <CheckOn width={wp('5.5%')} height={wp('5.5%')} />
        ) : (
          <CheckOff width={wp('5.5%')} height={wp('5.5%')} />
        )}
      </View>
      <Text style={[styles.text, {color: themeColors.text}]}>{children}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('4%'),
    borderRadius: wp('3%'),
    marginBottom: hp('2%'),
    backgroundColor: 'transparent',
  },
  icon: {
    marginRight: wp('3%'),
    marginTop: hp('0.2%'),
  },
  text: {
    fontSize: wp('3.8%'),
    flex: 1,
  },
});

export default CustomCheckItem;
