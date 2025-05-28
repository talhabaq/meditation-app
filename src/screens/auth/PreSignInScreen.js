import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import colors from '../../constants/colors';
import CustomButton from '../../components/CustomButton';

import AppleIcon from '../../assets/svgs/AppleIcon.svg';
import GoogleIcon from '../../assets/svgs/GoogleIcon.svg';
import EmailIcon from '../../assets/svgs/EmailIcon.svg';

const PreSignInScreen = ({navigation}) => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../assets/images/presignin-bg.png')}
        style={styles.banner}
        resizeMode="cover"
        imageStyle={styles.bannerImage}>
        <Text style={styles.title}>CLARITY</Text>
        <Text style={styles.subtitle}>Your reset begins here.</Text>
      </ImageBackground>
      <View style={{marginTop: hp('3%')}}>
        <CustomButton
          title="Continue with Apple"
          useGradient={false}
          btnStyle={{backgroundColor: colors.buttongray}}
          leftIcon={<AppleIcon width={wp('5%')} height={wp('5%')} />}
        />

        <CustomButton
          title="Continue with Google"
          useGradient={false}
          btnStyle={{marginTop: hp('1.5%'), backgroundColor: colors.buttongray}}
          leftIcon={<GoogleIcon width={wp('5%')} height={wp('5%')} />}
        />

        <CustomButton
          title="Sign In with Email"
          useGradient={true}
          btnStyle={{marginTop: hp('1.5%')}}
          leftIcon={<EmailIcon width={wp('5%')} height={wp('5%')} />}
          onPress={() => navigation.navigate('SignInScreen')}
        />
      </View>
      <Text style={styles.bottomText}>
        Not a member?{' '}
        <Text
          style={styles.signUpLink}
          onPress={() => navigation.navigate('SignUpScreen')}>
          Sign Up
        </Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    paddingHorizontal: wp('5%'),
    paddingTop: hp('4%'),
  },
  banner: {
    width: '100%',
    height: hp('57%'),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: wp('5%'),
    overflow: 'hidden',
  },
  bannerImage: {
    borderRadius: wp('5%'),
  },
  title: {
    fontSize: wp('7%'),
    color: colors.bg,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: wp('4%'),
    color: colors.bg,
    marginTop: hp('1%'),
  },
  bottomText: {
    marginTop: hp('3%'),
    color: colors.gray,
    fontSize: wp('3.8%'),
  },
  signUpLink: {
    color: colors.primary,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});

export default PreSignInScreen;
