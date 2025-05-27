import React from 'react';
import {TouchableOpacity, View, Text, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import colors from '../constants/colors';
import CheckOn from '../assets/svgs/CheckOn.svg';
import CheckOff from '../assets/svgs/CheckOff.svg';

const CustomCheckItem = ({checked, onPress, children}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.row} activeOpacity={0.7}>
      <View style={styles.icon}>
        {checked ? (
          <CheckOn width={wp('5.5%')} height={wp('5.5%')} />
        ) : (
          <CheckOff width={wp('5.5%')} height={wp('5.5%')} />
        )}
      </View>
      <Text style={styles.text}>{children}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: hp('4%'),
    paddingRight: wp('4%'),
  },
  icon: {
    marginRight: wp('3%'),
    marginTop: hp('0.5%'),
  },
  text: {
    color: colors.text,
    fontSize: wp('3.8%'),
    lineHeight: hp('2.8%'),
    flex: 1,
  },
});

export default CustomCheckItem;
