import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';

import MaleIcon from '../../assets/svgs/MaleIcon.svg';
import FemaleIcon from '../../assets/svgs/FemaleIcon.svg';
import DropdownIcon from '../../assets/svgs/DropdownIcon.svg';
import ArrowRight from '../../assets/svgs/ArrowRight.svg';
import CustomHeader from '../../components/CustomHeader';

const MyAccountScreen = () => {
  const [gender, setGender] = useState('Male');
  const [unit, setUnit] = useState('Metric');
  const [darkMode, setDarkMode] = useState(false);

  const [fullName, setFullName] = useState('John Doe');
  const [email, setEmail] = useState('john.doe@mail.com');
  const [birthday, setBirthday] = useState('11 April 1998');
  const [height, setHeight] = useState('175');
  const [weight, setWeight] = useState('65');

  return (
    <ScrollView style={styles.container}>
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
          onRightIconPress={() => {}}
          inputStyle={styles.halfInput}
        />
        <CustomInput
          placeholder="Weight (kg)"
          value={weight}
          onChangeText={setWeight}
          rightIcon={DropdownIcon}
          onRightIconPress={() => {}}
          inputStyle={styles.halfInput}
        />
      </View>

      <Text style={styles.sectionLabel}>Gender</Text>
      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => setGender('Male')}
          style={[styles.genderBtn, gender === 'Male' && styles.selectedBtn]}>
          <MaleIcon />
          <Text
            style={[
              styles.genderText,
              gender === 'Male' && styles.selectedText,
            ]}>
            Male
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setGender('Female')}
          style={[styles.genderBtn, gender === 'Female' && styles.selectedBtn]}>
          <FemaleIcon />
          <Text
            style={[
              styles.genderText,
              gender === 'Female' && styles.selectedText,
            ]}>
            Female
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionLabel}>App settings</Text>

      {/* Unit Toggle */}
      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => setUnit('Metric')}
          style={[styles.toggleBtn, unit === 'Metric' && styles.activeToggle]}>
          <Text
            style={[
              styles.toggleText,
              unit === 'Metric' && styles.activeToggleText,
            ]}>
            Metric
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setUnit('Imperial')}
          style={[
            styles.toggleBtn,
            unit === 'Imperial' && styles.activeToggle,
          ]}>
          <Text
            style={[
              styles.toggleText,
              unit === 'Imperial' && styles.activeToggleText,
            ]}>
            Imperial
          </Text>
        </TouchableOpacity>
      </View>

      {/* Dark Mode */}
      <View style={styles.settingRow}>
        <Text style={styles.settingLabel}>Dark Mode</Text>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          thumbColor={darkMode ? '#1DAC92' : '#ccc'}
        />
      </View>

      {/* Language */}
      <TouchableOpacity style={styles.settingRow}>
        <Text style={styles.settingLabel}>Language</Text>
        <View style={styles.rightRow}>
          <Text style={styles.valueText}>English</Text>
          <ArrowRight width={wp('4%')} height={hp('2.2%')} />
        </View>
      </TouchableOpacity>

      {/* Country */}
      <TouchableOpacity style={styles.settingRow}>
        <Text style={styles.settingLabel}>Country</Text>
        <View style={styles.rightRow}>
          <Text style={styles.valueText}>USA</Text>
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
    backgroundColor: '#121826',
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
    color: '#fff',
    marginVertical: hp('2%'),
    fontWeight: '600',
  },
  genderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#252D41',
    borderRadius: 10,
    paddingVertical: hp('1.3%'),
    paddingHorizontal: wp('4%'),
    flex: 1,
    justifyContent: 'center',
    marginRight: wp('2%'),
  },
  selectedBtn: {
    borderColor: '#1DAC92',
    backgroundColor: '#1DAC9244',
  },
  genderText: {
    marginLeft: wp('2%'),
    color: '#fff',
    fontSize: wp('4%'),
  },
  selectedText: {
    color: '#1DAC92',
    fontWeight: 'bold',
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: hp('1.2%'),
    backgroundColor: '#252D41',
    borderRadius: 10,
    alignItems: 'center',
  },
  activeToggle: {
    backgroundColor: '#1DAC92',
  },
  toggleText: {
    color: '#94A3B8',
    fontWeight: '600',
  },
  activeToggleText: {
    color: '#fff',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp('2%'),
  },
  settingLabel: {
    fontSize: wp('4.2%'),
    color: '#fff',
  },
  valueText: {
    fontSize: wp('4%'),
    color: '#fff',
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
