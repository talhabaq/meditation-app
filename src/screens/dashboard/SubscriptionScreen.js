import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import CustomHeader from '../../components/CustomHeader';
import CustomButton from '../../components/CustomButton';
import CheckIcon from '../../assets/svgs/CheckOn.svg';
import colors from '../../constants/colors';

const SubscriptionScreen = () => {
  const [selectedPlan, setSelectedPlan] = useState('yearly');

  return (
    <View style={styles.container}>
      <CustomHeader title="Subscription management" />

      {/* Free Plan Box */}
      <View style={styles.freeBox}>
        <Text style={styles.freeLabel}>Subscription</Text>
        <Text style={styles.freeValue}>Free</Text>
      </View>

      {/* Become Premium */}
      <Text style={styles.premiumHeading}>Become Premium</Text>
      {[
        '100+ sounds, noises and music',
        '500+ guided meditations',
        'Sleep recording',
        'Sleep tracking tips and insights',
      ].map((item, i) => (
        <View key={i} style={styles.featureRow}>
          <CheckIcon width={wp('4.5%')} height={wp('4.5%')} />
          <Text style={styles.featureText}>{item}</Text>
        </View>
      ))}

      {/* Pick Your Plan */}
      <View style={styles.planBox}>
        <Text style={styles.pickPlan}>Pick your plan</Text>

        <View style={styles.planOptionsRow}>
          {/* Monthly Plan */}
          <TouchableOpacity
            onPress={() => setSelectedPlan('monthly')}
            style={[
              styles.planOption,
              selectedPlan === 'monthly' && styles.selectedOption,
            ]}>
            <Text style={styles.planLabel}>MONTHLY</Text>
            <Text style={styles.planPrice}>$x.xx / month</Text>
          </TouchableOpacity>

          {/* Yearly Plan */}
          <TouchableOpacity
            onPress={() => setSelectedPlan('yearly')}
            style={[
              styles.planOption,
              selectedPlan === 'yearly' && styles.selectedOption,
            ]}>
            <Text style={styles.planLabel}>YEARLY</Text>
            <Text style={styles.planPrice}>$x.xx / year</Text>
            <Text style={styles.monthlyRate}>($x.xx / month)</Text>
          </TouchableOpacity>
        </View>

        <CustomButton
          title="Continue"
          onPress={() => console.log('Selected plan:', selectedPlan)}
          style={styles.continueBtn}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121826',
    // padding: wp('5%'),
  },
  freeBox: {
    backgroundColor: '#252D41',
    padding: wp('5%'),
    borderRadius: wp('3%'),
    marginTop: hp('2%'),
    marginBottom: hp('3%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: wp('5%'),
  },
  freeLabel: {
    color: colors.gray,
    fontSize: wp('3.8%'),
  },
  freeValue: {
    color: '#fff',
    fontSize: wp('4.2%'),
    fontWeight: '600',
  },
  premiumHeading: {
    color: '#fff',
    fontSize: wp('4.5%'),
    fontWeight: '600',
    marginBottom: hp('2%'),
    marginHorizontal: wp('5%'),
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('1.2%'),
    marginHorizontal: wp('5%'),
  },
  featureText: {
    color: colors.text,
    fontSize: wp('3.8%'),
    marginLeft: wp('3%'),
  },
  planBox: {
    backgroundColor: '#252D41',
    borderRadius: wp('4%'),
    padding: wp('4%'),
    marginTop: hp('34%'),
  },
  pickPlan: {
    fontSize: wp('4.5%'),
    color: '#fff',
    fontWeight: '600',
    marginBottom: hp('2%'),
    textAlign: 'center',
  },
  planOptionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: wp('3%'),
  },
  planOption: {
    flex: 1,
    borderRadius: wp('3%'),
    borderWidth: 1.5,
    borderColor: '#444C5E',
    padding: wp('4%'),
    backgroundColor: 'transparent',
  },
  selectedOption: {
    borderColor: colors.primary,
    backgroundColor: '#1DAC9215',
  },
  planLabel: {
    color: '#fff',
    fontSize: wp('3.5%'),
    fontWeight: '600',
    marginBottom: hp('0.5%'),
  },
  planPrice: {
    color: colors.text,
    fontSize: wp('3.8%'),
  },
  monthlyRate: {
    color: colors.gray,
    fontSize: wp('3.3%'),
    marginTop: hp('0.5%'),
  },
  continueBtn: {
    marginTop: hp('3%'),
    paddingVertical: hp('1.6%'),
  },
});

export default SubscriptionScreen;
