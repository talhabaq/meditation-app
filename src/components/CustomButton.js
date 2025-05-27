import React from 'react';
import {TouchableOpacity, Text, StyleSheet, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import colors from '../constants/colors';

const CustomButton = ({
  title = 'Next',
  onPress,
  btnStyle = {},
  textStyle = {},
  useGradient = true,
  leftIcon = null,
}) => {
  const ButtonContent = () => (
    <View style={styles.contentRow}>
      {leftIcon && <View style={styles.iconWrapper}>{leftIcon}</View>}
      <Text
        style={[styles.buttonText, textStyle]}
        numberOfLines={1}
        ellipsizeMode="tail">
        {title}
      </Text>
    </View>
  );

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.buttonWrapper, btnStyle]}>
      {useGradient ? (
        <LinearGradient
          colors={['#1DAC92', '#1DAC92', '#228E8E']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          style={styles.gradient}>
          <ButtonContent />
        </LinearGradient>
      ) : (
        <View style={[styles.nonGradient]}>
          <ButtonContent />
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonWrapper: {
    width: wp('90%'),
    height: hp('8%'),
    borderRadius: wp('3%'),
    overflow: 'hidden',
    alignSelf: 'center',
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: wp('3%'),
  },
  nonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1D2433',
    borderRadius: wp('3%'),
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    paddingHorizontal: wp('4%'),
  },
  iconWrapper: {
    marginRight: wp('2.5%'),
  },
  buttonText: {
    color: colors.text,
    fontWeight: '700',
    fontSize: wp('4.2%'),
    textAlignVertical: 'center',
  },
});

export default CustomButton;
