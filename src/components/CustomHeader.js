import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useSelector} from 'react-redux';
import {lightTheme, darkTheme} from '../constants/colors';

const CustomHeader = ({title, style = {}, backIcon = true}) => {
  const navigation = useNavigation();
  const theme = useSelector(state => state.theme.theme);
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <View style={[styles.container, style]}>
      {backIcon && (
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Ionicons
            name="chevron-back"
            size={wp('6%')}
            color={themeColors.text}
          />
        </TouchableOpacity>
      )}

      {title ? (
        <Text style={[styles.title, {color: themeColors.text}]}>{title}</Text>
      ) : null}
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
    fontSize: wp('5%'),
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
    marginRight: wp('6%'),
  },
});

export default CustomHeader;
