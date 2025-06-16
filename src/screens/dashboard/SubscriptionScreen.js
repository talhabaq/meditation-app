import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useSelector} from 'react-redux';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import CustomHeader from '../../components/CustomHeader';
import CustomButton from '../../components/CustomButton';
import CheckIcon from '../../assets/svgs/CheckOn.svg';
import themeColors from '../../constants/colors';

const SubscriptionScreen = () => {
  const theme = useSelector(state => state.theme.theme);
  const colors = themeColors[theme];
  const styles = getStyles(colors);

  const [selectedPlan, setSelectedPlan] = useState('yearly');

  return (
    <View style={styles.container}>
      <CustomHeader title="Subscription management" />

      <View style={styles.freeBox}>
        <Text style={styles.freeLabel}>Subscription</Text>
        <Text style={styles.freeValue}>Free</Text>
      </View>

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

      <View style={styles.planBox}>
        <Text style={styles.pickPlan}>Pick your plan</Text>

        <View style={styles.planOptionsRow}>
          <TouchableOpacity
            onPress={() => setSelectedPlan('monthly')}
            style={[
              styles.planOption,
              selectedPlan === 'monthly' && styles.selectedOption,
            ]}>
            <Text style={styles.planLabel}>MONTHLY</Text>
            <Text style={styles.planPrice}>$x.xx / month</Text>
          </TouchableOpacity>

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

const getStyles = colors =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.bg,
    },
    freeBox: {
      backgroundColor: colors.buttongray,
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
      color: colors.text,
      fontSize: wp('4.2%'),
      fontWeight: '600',
    },
    premiumHeading: {
      color: colors.text,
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
      backgroundColor: colors.buttongray,
      borderRadius: wp('4%'),
      padding: wp('4%'),
      marginTop: hp('34%'),
      marginHorizontal: wp('5%'),
    },
    pickPlan: {
      fontSize: wp('4.5%'),
      color: colors.text,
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
      backgroundColor: `${colors.primary}15`, // light tint of primary
    },
    planLabel: {
      color: colors.text,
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
