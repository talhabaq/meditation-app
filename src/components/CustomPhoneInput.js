import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/Ionicons';
import {useSelector} from 'react-redux';
import {lightTheme, darkTheme} from '../constants/colors';

const countryList = [
  {code: '+1', name: 'US', flag: '🇺🇸'},
  {code: '+91', name: 'IN', flag: '🇮🇳'},
  {code: '+44', name: 'UK', flag: '🇬🇧'},
  {code: '+92', name: 'PK', flag: '🇵🇰'},
];

const CustomPhoneInput = ({value, onChangeText}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countryList[0]);
  const [isFocused, setIsFocused] = useState(false);

  const theme = useSelector(state => state.theme.theme);
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  const handleCountrySelect = country => {
    setSelectedCountry(country);
    setModalVisible(false);
  };

  return (
    <>
      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: themeColors.buttongray,
            borderColor: isFocused ? themeColors.primary : 'transparent',
          },
        ]}>
        {/* Country Code Picker */}
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={styles.countryCodeBox}
          activeOpacity={0.7}>
          <Text style={styles.flag}>{selectedCountry.flag}</Text>
          <Icon
            name="chevron-down"
            size={wp('4%')}
            color={themeColors.text}
            style={{marginLeft: wp('1%')}}
          />
        </TouchableOpacity>

        {/* Phone Number Input */}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          keyboardType="phone-pad"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={`${selectedCountry.code} 8888 8888 888`}
          placeholderTextColor={themeColors.gray}
          style={[styles.input, {color: themeColors.text}]}
        />
      </View>

      {/* Modal for Country Selection */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}>
          <View
            style={[styles.modalContent, {backgroundColor: themeColors.bg}]}>
            <FlatList
              data={countryList}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.countryItem}
                  onPress={() => handleCountrySelect(item)}>
                  <Text style={[styles.countryText, {color: themeColors.text}]}>
                    {item.flag} {item.name} ({item.code})
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </>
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
    borderWidth: 1,
    alignSelf: 'center',
    marginBottom: hp('2%'),
  },
  countryCodeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: wp('3%'),
  },
  flag: {
    fontSize: wp('5.5%'),
  },
  input: {
    flex: 1,
    fontSize: wp('4%'),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: '#00000066',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: wp('80%'),
    borderRadius: wp('3%'),
    padding: wp('4%'),
  },
  countryItem: {
    paddingVertical: hp('1.5%'),
  },
  countryText: {
    fontSize: wp('4%'),
  },
});

export default CustomPhoneInput;
