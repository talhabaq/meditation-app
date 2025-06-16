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
import {useSelector} from 'react-redux';
import {lightTheme, darkTheme} from '../../constants/colors';
import CustomButton from '../../components/CustomButton';

import AppleIcon from '../../assets/svgs/AppleIcon.svg';
import GoogleIcon from '../../assets/svgs/GoogleIcon.svg';
import EmailIcon from '../../assets/svgs/EmailIcon.svg';

const PreSignInScreen = ({navigation}) => {
  const theme = useSelector(state => state.theme.theme);
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <View style={[styles.container, {backgroundColor: themeColors.bg}]}>
      <ImageBackground
        source={require('../../assets/images/presignin-bg.png')}
        style={styles.banner}
        resizeMode="cover"
        imageStyle={styles.bannerImage}>
        <Text style={[styles.title, {color: themeColors.bg}]}>CLARITY</Text>
        <Text style={[styles.subtitle, {color: themeColors.bg}]}>
          Your reset begins here.
        </Text>
      </ImageBackground>

      <View style={{marginTop: hp('3%')}}>
        <CustomButton
          title="Continue with Apple"
          useGradient={false}
          btnStyle={{backgroundColor: themeColors.buttongray}}
          leftIcon={<AppleIcon width={wp('5%')} height={wp('5%')} />}
        />

        <CustomButton
          title="Continue with Google"
          useGradient={false}
          btnStyle={{
            marginTop: hp('1.5%'),
            backgroundColor: themeColors.buttongray,
          }}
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

      <Text style={[styles.bottomText, {color: themeColors.gray}]}>
        Not a member?{' '}
        <Text
          style={[styles.signUpLink, {color: themeColors.primary}]}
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
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: wp('4%'),
    marginTop: hp('1%'),
  },
  bottomText: {
    marginTop: hp('3%'),
    fontSize: wp('3.8%'),
  },
  signUpLink: {
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});

export default PreSignInScreen;
