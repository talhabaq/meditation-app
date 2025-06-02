import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Switch,
  TouchableOpacity,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import CustomHeader from '../../components/CustomHeader';
import CustomButton from '../../components/CustomButton';

import colors from '../../constants/colors';
import EditIcon from '../../assets/svgs/Edit.svg';

import SleepIcon from '../../assets/svgs/SleepIcon.svg';
import MindIcon from '../../assets/svgs/MindIcon.svg';

const GoalsAndProgramsScreen = ({navigation}) => {
  const [betterSleep, setBetterSleep] = useState(true);
  const [reduceStress, setReduceStress] = useState(false);
  const [declutterMind, setDeclutterMind] = useState(false);

  return (
    <View style={styles.container}>
      <CustomHeader title="Goals and programs" />

      {/* My Goals */}
      <Text style={styles.sectionTitle}>My goals</Text>
      <View style={styles.goalRow}>
        <View style={styles.goalLeft}>
          <MindIcon width={wp('6%')} height={wp('6%')} />
          <Text style={styles.goalLabel}>Mindfulness</Text>
        </View>
        <View style={styles.goalRight}>
          <Text style={styles.goalValue}>10 min / day</Text>
          <TouchableOpacity onPress={() => console.log('Edit Mind')}>
            <EditIcon
              width={wp('5%')}
              height={wp('5%')}
              onPress={() => navigation.navigate('GoalSetupScreen')}
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.goalRow}>
        <View style={styles.goalLeft}>
          <SleepIcon width={wp('6%')} height={wp('6%')} />
          <Text style={styles.goalLabel}>Sleep</Text>
        </View>
        <View style={styles.goalRight}>
          <Text style={styles.goalValue}>8:00 h / day</Text>
          <TouchableOpacity onPress={() => console.log('Edit Sleep')}>
            <EditIcon
              width={wp('5%')}
              height={wp('5%')}
              onPress={() => navigation.navigate('GoalSetupScreen')}
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Active Programs */}
      <Text style={styles.sectionTitle}>Active program</Text>

      {[
        {
          label: 'Better Sleep',
          desc: 'Daily content to support your sleep.',
          image: require('../../assets/images/focus.png'),
          value: betterSleep,
          onChange: setBetterSleep,
        },
        {
          label: 'Reduce Stress',
          desc: 'Daily content to cope with daily challenges.',
          image: require('../../assets/images/relax.png'),
          value: reduceStress,
          onChange: setReduceStress,
        },
        {
          label: 'Declutter Mind',
          desc: 'Guided and unguided meditation selection.',
          image: require('../../assets/images/beach.png'),
          value: declutterMind,
          onChange: setDeclutterMind,
        },
      ].map((item, i) => (
        <View style={styles.programRow} key={i}>
          <View style={styles.programInfo}>
            <Image source={item.image} style={styles.programImage} />
            <View style={{flex: 1}}>
              <Text style={styles.programTitle}>{item.label}</Text>
              <Text style={styles.programDesc}>{item.desc}</Text>
            </View>
          </View>
          <Switch
            value={item.value}
            onValueChange={item.onChange}
            thumbColor={item.value ? colors.primary : '#ccc'}
          />
        </View>
      ))}

      <CustomButton
        title="Save"
        onPress={() => console.log('Save pressed')}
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
  sectionTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
    color: colors.text,
    marginVertical: hp('2%'),
  },
  goalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp('1.5%'),
  },
  goalLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalLabel: {
    marginLeft: wp('2.5%'),
    color: '#fff',
    fontSize: wp('4.2%'),
  },
  goalRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('3%'),
  },
  goalValue: {
    color: '#fff',
    fontSize: wp('4%'),
    marginRight: wp('1%'),
  },
  divider: {
    height: 1,
    backgroundColor: '#252D41',
    marginVertical: hp('2%'),
  },
  programRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: hp('2%'),
  },
  programInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: wp('2%'),
  },
  programImage: {
    width: wp('12%'),
    height: wp('12%'),
    borderRadius: wp('6%'),
    marginRight: wp('3%'),
  },
  programTitle: {
    color: '#fff',
    fontSize: wp('4%'),
    fontWeight: '600',
  },
  programDesc: {
    color: colors.gray,
    fontSize: wp('3.5%'),
    marginTop: hp('0.5%'),
  },
  saveButton: {
    marginTop: hp('3%'),
    paddingVertical: hp('1.8%'),
  },
});

export default GoalsAndProgramsScreen;
