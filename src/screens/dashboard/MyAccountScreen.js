import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import CustomHeader from '../../components/CustomHeader';

import MaleIcon from '../../assets/svgs/MaleIcon.svg';
import FemaleIcon from '../../assets/svgs/FemaleIcon.svg';
import DropdownIcon from '../../assets/svgs/DropdownIcon.svg';
import ArrowRight from '../../assets/svgs/ArrowRight.svg';

import {lightTheme, darkTheme} from '../../constants/colors';
import {setTheme} from '../../redux/themeSlice';

const MyAccountScreen = () => {
  const theme = useSelector(state => state.theme.theme);
  const dispatch = useDispatch();
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  const [gender, setGender] = useState('Male');
  const [unit, setUnit] = useState('Metric');
  const [fullName, setFullName] = useState('John Doe');
  const [email, setEmail] = useState('john.doe@mail.com');
  const [birthday, setBirthday] = useState('11 April 1998');
  const [height, setHeight] = useState('175');
  const [weight, setWeight] = useState('65');

  const toggleTheme = () => {
    dispatch(setTheme(theme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ScrollView style={[styles.container, {backgroundColor: themeColors.bg}]}>
      <CustomHeader title={'My Account'} style={styles.header} />

      <CustomInput
        placeholder="Full name"
        value={fullName}
        onChangeText={setFullName}
      />
      <CustomInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <CustomInput
        placeholder="Birthday"
        value={birthday}
        onChangeText={setBirthday}
        rightIcon={DropdownIcon}
        onRightIconPress={() => console.log('Open date picker')}
      />

      <View style={styles.row}>
        <CustomInput
          placeholder="Height (cm)"
          value={height}
          onChangeText={setHeight}
          rightIcon={DropdownIcon}
          inputStyle={styles.halfInput}
        />
        <CustomInput
          placeholder="Weight (kg)"
          value={weight}
          onChangeText={setWeight}
          rightIcon={DropdownIcon}
          inputStyle={styles.halfInput}
        />
      </View>

      <Text style={[styles.sectionLabel, {color: themeColors.text}]}>
        Gender
      </Text>
      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => setGender('Male')}
          style={[
            styles.genderBtn,
            gender === 'Male' && {
              borderColor: themeColors.primary,
              backgroundColor: themeColors.selected,
            },
          ]}>
          <MaleIcon />
          <Text
            style={[
              styles.genderText,
              {color: themeColors.text},
              gender === 'Male' && {color: themeColors.primary, fontWeight: 'bold'},
            ]}>
            Male
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setGender('Female')}
          style={[
            styles.genderBtn,
            gender === 'Female' && {
              borderColor: themeColors.primary,
              backgroundColor: themeColors.selected,
            },
          ]}>
          <FemaleIcon />
          <Text
            style={[
              styles.genderText,
              {color: themeColors.text},
              gender === 'Female' && {color: themeColors.primary, fontWeight: 'bold'},
            ]}>
            Female
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.sectionLabel, {color: themeColors.text}]}>
        App settings
      </Text>

      {/* Unit Toggle */}
      <View style={styles.row}>
        {['Metric', 'Imperial'].map(unitOption => (
          <TouchableOpacity
            key={unitOption}
            onPress={() => setUnit(unitOption)}
            style={[
              styles.toggleBtn,
              {
                backgroundColor:
                  unit === unitOption ? themeColors.primary : themeColors.buttongray,
              },
            ]}>
            <Text
              style={{
                color:
                  unit === unitOption ? themeColors.text : themeColors.gray,
                fontWeight: '600',
              }}>
              {unitOption}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Dark Mode Toggle */}
      <View style={styles.settingRow}>
        <Text style={[styles.settingLabel, {color: themeColors.text}]}>Dark Mode</Text>
        <Switch
          value={theme === 'dark'}
          onValueChange={toggleTheme}
          thumbColor={theme === 'dark' ? themeColors.primary : '#ccc'}
        />
      </View>

      {/* Language */}
      <TouchableOpacity style={styles.settingRow}>
        <Text style={[styles.settingLabel, {color: themeColors.text}]}>Language</Text>
        <View style={styles.rightRow}>
          <Text style={[styles.valueText, {color: themeColors.text}]}>English</Text>
          <ArrowRight width={wp('4%')} height={hp('2.2%')} />
        </View>
      </TouchableOpacity>

      {/* Country */}
      <TouchableOpacity style={styles.settingRow}>
        <Text style={[styles.settingLabel, {color: themeColors.text}]}>Country</Text>
        <View style={styles.rightRow}>
          <Text style={[styles.valueText, {color: themeColors.text}]}>USA</Text>
          <ArrowRight width={wp('4%')} height={hp('2.2%')} />
        </View>
      </TouchableOpacity>

      <CustomButton
        title="Save"
        onPress={() => console.log('Save Pressed')}
        btnStyle={styles.saveButton}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp('5%'),
  },
  header: {
    bottom: hp(2),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: wp('4%'),
  },
  halfInput: {
    width: wp('42%'),
  },
  sectionLabel: {
    fontSize: wp('4.2%'),
    marginVertical: hp('2%'),
    fontWeight: '600',
  },
  genderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 10,
    paddingVertical: hp('1.3%'),
    paddingHorizontal: wp('4%'),
    flex: 1,
    justifyContent: 'center',
    marginRight: wp('2%'),
  },
  genderText: {
    marginLeft: wp('2%'),
    fontSize: wp('4%'),
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: hp('1.2%'),
    borderRadius: 10,
    alignItems: 'center',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp('2%'),
  },
  settingLabel: {
    fontSize: wp('4.2%'),
  },
  valueText: {
    fontSize: wp('4%'),
    marginRight: wp('2%'),
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  saveButton: {
    marginTop: hp('4%'),
    marginBottom: hp(5),
  },
});

export default MyAccountScreen;
