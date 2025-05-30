import React, {useState} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import CustomHeader from '../../components/CustomHeader';
import CustomButton from '../../components/CustomButton';
import LeafIcon from '../../assets/svgs/MindIcon.svg'; // Replace with your actual SVG

import colors from '../../constants/colors';

const GoalSetupScreen = () => {
  const [selectedHour, setSelectedHour] = useState('10');
  const [selectedMinute, setSelectedMinute] = useState('00');

  const hours = [...Array(12)].map((_, i) =>
    (i + 1).toString().padStart(2, '0'),
  );
  const minutes = [...Array(60)].map((_, i) => i.toString().padStart(2, '0'));

  return (
    <View style={styles.container}>
      <CustomHeader title="My goal" />

      {/* Leaf Icon */}
      <View style={styles.iconContainer}>
        <LeafIcon width={wp('20%')} height={wp('20%')} />
      </View>

      {/* Headings */}
      <Text style={styles.goalTitle}>Mindful minutes</Text>
      <Text style={styles.subText}>
        How many minutes per day{'\n'}would you like to meditate?
      </Text>

      {/* Time Pickers */}
      <View style={styles.pickerRow}>
        <Picker
          selectedValue={selectedHour}
          onValueChange={setSelectedHour}
          style={styles.picker}>
          {hours.map(h => (
            <Picker.Item label={h} value={h} key={h} />
          ))}
        </Picker>

        <Picker
          selectedValue={selectedMinute}
          onValueChange={setSelectedMinute}
          style={styles.picker}>
          {minutes.map(m => (
            <Picker.Item label={m} value={m} key={m} />
          ))}
        </Picker>

        <View style={styles.minLabel}>
          <Text style={styles.minText}>MIN</Text>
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
    backgroundColor: '#121826',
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
    color: '#fff',
    fontWeight: '700',
    textAlign: 'center',
    marginTop: hp('1%'),
  },
  subText: {
    fontSize: wp('3.7%'),
    color: colors.gray,
    textAlign: 'center',
    marginVertical: hp('1%'),
    lineHeight: hp('2.7%'),
  },
  pickerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#2B3240',
    borderRadius: wp('3%'),
    borderColor: colors.primary,
    borderWidth: 1,
    marginVertical: hp('3%'),
  },
  picker: {
    flex: 1,
    height: hp('9%'),
    color: '#fff',
  },
  minLabel: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp('3%'),
  },
  minText: {
    fontSize: wp('4%'),
    color: '#fff',
    fontWeight: '600',
  },
  saveButton: {
    marginTop: hp('2%'),
    paddingVertical: hp('1.8%'),
  },
});

export default GoalSetupScreen;
