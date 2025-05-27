import React, {useState} from 'react';
import {TextInput, View, StyleSheet, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import colors from '../constants/colors';
import EyeOn from '../assets/svgs/EyeOff.svg';
import EyeOff from '../assets/svgs/EyeOff.svg';

const CustomInput = ({
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  showEyeIcon = false,
  inputStyle = {},
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hidePassword, setHidePassword] = useState(secureTextEntry);

  return (
    <View
      style={[
        styles.inputWrapper,
        isFocused && {borderColor: colors.primary},
        inputStyle,
      ]}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={colors.gray}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={hidePassword}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...rest}
      />

      {showEyeIcon && (
        <TouchableOpacity onPress={() => setHidePassword(!hidePassword)}>
          {hidePassword ? (
            <EyeOff width={wp('5.5%')} height={wp('5.5%')} />
          ) : (
            <EyeOn width={wp('5.5%')} height={wp('5.5%')} />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  inputWrapper: {
    width: wp('90%'),
    height: hp('7.5%'),
    backgroundColor: '#2B3240',
    borderRadius: wp('3%'),
    paddingHorizontal: wp('4%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'transparent',
    alignSelf: 'center',
    marginBottom: hp('2%'),
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: wp('4%'),
  },
});

export default CustomInput;
