import React, {useState} from 'react';
import {View, Text, Switch, StyleSheet} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {useSelector} from 'react-redux';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import CustomHeader from '../../components/CustomHeader';
import CustomButton from '../../components/CustomButton';
import {lightTheme, darkTheme} from '../../constants/colors';

const NotificationsScreen = () => {
  const theme = useSelector(state => state.theme.theme);
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  const [meditationEnabled, setMeditationEnabled] = useState(true);
  const [contentEnabled, setContentEnabled] = useState(true);
  const [promoEnabled, setPromoEnabled] = useState(false);

  const [selectedHour, setSelectedHour] = useState('10');
  const [selectedMinute, setSelectedMinute] = useState('00');
  const [selectedPeriod, setSelectedPeriod] = useState('PM');

  const hours = [...Array(12)].map((_, i) =>
    (i + 1).toString().padStart(2, '0'),
  );
  const minutes = [...Array(60)].map((_, i) => i.toString().padStart(2, '0'));

  return (
    <View style={[styles.container, {backgroundColor: themeColors.bg}]}>
      <CustomHeader title="Notifications" />

      {/* Meditation Reminder */}
      <View style={styles.section}>
        <View style={styles.row}>
          <View>
            <Text style={[styles.label, {color: themeColors.text}]}>
              Meditation reminders
            </Text>
            <Text style={[styles.subText, {color: themeColors.gray}]}>
              Daily scheduled reminder
            </Text>
          </View>
          <Switch
            value={meditationEnabled}
            onValueChange={setMeditationEnabled}
            thumbColor={meditationEnabled ? themeColors.primary : '#ccc'}
          />
        </View>

        {/* Time Picker */}
        {meditationEnabled && (
          <View
            style={[
              styles.pickerRow,
              {
                backgroundColor: themeColors.input,
                borderColor: themeColors.primary,
              },
            ]}>
            <Picker
              selectedValue={selectedHour}
              onValueChange={itemValue => setSelectedHour(itemValue)}
              style={[styles.picker, {color: themeColors.text}]}>
              {hours.map(h => (
                <Picker.Item label={h} value={h} key={h} />
              ))}
            </Picker>

            <Picker
              selectedValue={selectedMinute}
              onValueChange={itemValue => setSelectedMinute(itemValue)}
              style={[styles.picker, {color: themeColors.text}]}>
              {minutes.map(m => (
                <Picker.Item label={m} value={m} key={m} />
              ))}
            </Picker>

            <Picker
              selectedValue={selectedPeriod}
              onValueChange={itemValue => setSelectedPeriod(itemValue)}
              style={[styles.picker, {color: themeColors.text}]}>
              <Picker.Item label="AM" value="AM" />
              <Picker.Item label="PM" value="PM" />
            </Picker>
          </View>
        )}
      </View>

      <View style={[styles.divider, {backgroundColor: themeColors.line}]} />

      {/* Content Notification */}
      <View style={styles.row}>
        <View>
          <Text style={[styles.label, {color: themeColors.text}]}>
            Content notification
          </Text>
          <Text style={[styles.subText, {color: themeColors.gray}]}>
            Get daily mindful content.
          </Text>
        </View>
        <Switch
          value={contentEnabled}
          onValueChange={setContentEnabled}
          thumbColor={contentEnabled ? themeColors.primary : '#ccc'}
        />
      </View>

      <View style={[styles.divider, {backgroundColor: themeColors.line}]} />

      {/* Promo Offers */}
      <View style={styles.row}>
        <View>
          <Text style={[styles.label, {color: themeColors.text}]}>
            Promo offers
          </Text>
          <Text style={[styles.subText, {color: themeColors.gray}]}>
            Notify me about special prices.
          </Text>
        </View>
        <Switch
          value={promoEnabled}
          onValueChange={setPromoEnabled}
          thumbColor={promoEnabled ? themeColors.primary : '#ccc'}
        />
      </View>

      <CustomButton
        title="Save"
        onPress={() => console.log('Save pressed')}
        btnStyle={styles.saveButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp('5%'),
  },
  section: {
    marginBottom: hp('2%'),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp('1.5%'),
  },
  label: {
    fontSize: wp('4.2%'),
    fontWeight: '600',
  },
  subText: {
    fontSize: wp('3.4%'),
    marginTop: hp('0.5%'),
  },
  divider: {
    height: 1,
    marginVertical: hp('2%'),
  },
  pickerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: wp('3%'),
    borderWidth: 1,
    marginTop: hp('1.5%'),
  },
  picker: {
    flex: 1,
    height: hp('8%'),
  },
  saveButton: {
    marginTop: hp('4%'),
  },
});

export default NotificationsScreen;
