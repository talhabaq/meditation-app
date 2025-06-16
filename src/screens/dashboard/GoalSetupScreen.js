import React, {useState} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {useSelector} from 'react-redux';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import CustomHeader from '../../components/CustomHeader';
import CustomButton from '../../components/CustomButton';
import LeafIcon from '../../assets/svgs/MindIcon.svg';

import {lightTheme, darkTheme} from '../../constants/colors';

const GoalSetupScreen = () => {
  const theme = useSelector(state => state.theme.theme);
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  const [selectedHour, setSelectedHour] = useState('10');
  const [selectedMinute, setSelectedMinute] = useState('00');

  const hours = [...Array(12)].map((_, i) =>
    (i + 1).toString().padStart(2, '0'),
  );
  const minutes = [...Array(60)].map((_, i) => i.toString().padStart(2, '0'));

  return (
    <View style={[styles.container, {backgroundColor: themeColors.bg}]}>
      <CustomHeader title="My goal" />

      <View style={styles.iconContainer}>
        <LeafIcon width={wp('20%')} height={wp('20%')} />
      </View>

      <Text style={[styles.goalTitle, {color: themeColors.text}]}>
        Mindful minutes
      </Text>
      <Text style={[styles.subText, {color: themeColors.gray}]}>
        How many minutes per day{'\n'}would you like to meditate?
      </Text>

      <View
        style={[
          styles.pickerRow,
          {
            backgroundColor: themeColors.buttongray,
            borderColor: themeColors.primary,
          },
        ]}>
        <Picker
          selectedValue={selectedHour}
          onValueChange={setSelectedHour}
          style={[styles.picker, {color: themeColors.text}]}>
          {hours.map(h => (
            <Picker.Item label={h} value={h} key={h} />
          ))}
        </Picker>

        <Picker
          selectedValue={selectedMinute}
          onValueChange={setSelectedMinute}
          style={[styles.picker, {color: themeColors.text}]}>
          {minutes.map(m => (
            <Picker.Item label={m} value={m} key={m} />
          ))}
        </Picker>

        <View style={styles.minLabel}>
          <Text style={[styles.minText, {color: themeColors.text}]}>MIN</Text>
        </View>
      </View>

      <CustomButton
        title="Save"
        onPress={() =>
          console.log(`${selectedHour}:${selectedMinute} MIN saved`)
        }
        style={styles.saveButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp('5%'),
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp('3%'),
    marginBottom: hp('2%'),
  },
  goalTitle: {
    fontSize: wp('5%'),
    fontWeight: '700',
    textAlign: 'center',
    marginTop: hp('1%'),
  },
  subText: {
    fontSize: wp('3.7%'),
    textAlign: 'center',
    marginVertical: hp('1%'),
    lineHeight: hp('2.7%'),
  },
  pickerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: wp('3%'),
    borderWidth: 1,
    marginVertical: hp('3%'),
  },
  picker: {
    flex: 1,
    height: hp('9%'),
  },
  minLabel: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp('3%'),
  },
  minText: {
    fontSize: wp('4%'),
    fontWeight: '600',
  },
  saveButton: {
    marginTop: hp('2%'),
    paddingVertical: hp('1.8%'),
  },
});

export default GoalSetupScreen;
