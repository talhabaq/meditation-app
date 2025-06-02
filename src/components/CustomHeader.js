import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import colors from '../constants/colors';

const CustomHeader = ({title, style = {}, backIcon = true}) => {
  const navigation = useNavigation();

  return (
    <View style={[styles.container, style]}>
      {backIcon && (
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={wp('6%')} color={colors.text} />
        </TouchableOpacity>
      )}

      {title ? <Text style={styles.title}>{title}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingTop: hp('2%'),
    paddingBottom: hp('1%'),
    paddingHorizontal: wp('4%'),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  backButton: {
    right: wp(4),
    padding: wp('1%'),
  },
  title: {
    color: colors.text,
    fontSize: wp('5%'),
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
    marginRight: wp('6%'),
  },
});

export default CustomHeader;
