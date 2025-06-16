import React, {useState} from 'react';
import {TextInput, View, StyleSheet, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useSelector} from 'react-redux';
import {lightTheme, darkTheme} from '../constants/colors';

import EyeOn from '../assets/svgs/EyeOff.svg'; // Corrected icon
import EyeOff from '../assets/svgs/EyeOff.svg';

const CustomInput = ({
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  showEyeIcon = false,
  inputStyle = {},
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  ...rest
}) => {
  const theme = useSelector(state => state.theme.theme);
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  const [isFocused, setIsFocused] = useState(false);
  const [hidePassword, setHidePassword] = useState(secureTextEntry);

  return (
    <View
      style={[
        styles.inputWrapper,
        {
          backgroundColor: themeColors.buttongray,
          borderColor: isFocused ? themeColors.primary : 'transparent',
        },
        inputStyle,
      ]}>
      {/* Left Icon */}
      {LeftIcon && (
        <View style={styles.iconWrapper}>
          <LeftIcon width={wp('5.5%')} height={wp('5.5%')} />
        </View>
      )}

      {/* Text Input */}
      <TextInput
        style={[
          styles.input,
          {
            color: themeColors.text,
            marginLeft: LeftIcon ? wp('2%') : 0,
          },
        ]}
        placeholder={placeholder}
        placeholderTextColor={themeColors.gray}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={hidePassword}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...rest}
      />

      {/* Right Icon / Eye Icon */}
      {showEyeIcon ? (
        <TouchableOpacity onPress={() => setHidePassword(!hidePassword)}>
          {hidePassword ? (
            <EyeOff width={wp('5.5%')} height={wp('5.5%')} />
          ) : (
            <EyeOn width={wp('5.5%')} height={wp('5.5%')} />
          )}
        </TouchableOpacity>
      ) : RightIcon ? (
        <TouchableOpacity onPress={rest.onRightIconPress}>
          <RightIcon width={wp('5.5%')} height={wp('5.5%')} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  inputWrapper: {
    width: wp('90%'),
    height: hp('7.5%'),
    borderRadius: wp('3%'),
    paddingHorizontal: wp('4%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    alignSelf: 'center',
    marginBottom: hp('2%'),
  },
  input: {
    flex: 1,
    fontSize: wp('4%'),
  },
  iconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CustomInput;
