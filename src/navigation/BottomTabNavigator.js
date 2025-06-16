import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useSelector} from 'react-redux';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

// SVGs
import HomeOn from '../assets/svgs/HomeOn.svg';
import HomeOff from '../assets/svgs/HomeOff.svg';
import DiscoverOn from '../assets/svgs/DiscoverOn.svg';
import DiscoverOff from '../assets/svgs/DiscoverOff.svg';
import ProgressOn from '../assets/svgs/ProgressOn.svg';
import ProgressOff from '../assets/svgs/ProgressOff.svg';
import SettingsOn from '../assets/svgs/SettingsOn.svg';
import SettingsOff from '../assets/svgs/SettingsOff.svg';

// Screens
import Home from '../screens/dashboard/Home';
import Discover from '../screens/dashboard/Discover';
import Progress from '../screens/dashboard/Progress';
import Settings from '../screens/dashboard/Settings';

// Theme Colors
import {lightTheme, darkTheme} from '../constants/colors';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  const theme = useSelector(state => state.theme.theme);
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: themeColors.bg,
          height: hp(9),
          borderTopWidth: 0,
        },
        tabBarShowLabel: true,
        tabBarLabelStyle: {
          fontSize: 10,
        },
        tabBarIcon: ({focused}) => {
          switch (route.name) {
            case 'Home':
              return focused ? (
                <HomeOn width={20} height={20} />
              ) : (
                <HomeOff width={20} height={20} />
              );
            case 'Discover':
              return focused ? (
                <DiscoverOn width={20} height={20} />
              ) : (
                <DiscoverOff width={20} height={20} />
              );
            case 'Progress':
              return focused ? (
                <ProgressOn width={20} height={20} />
              ) : (
                <ProgressOff width={20} height={20} />
              );
            case 'Settings':
              return focused ? (
                <SettingsOn width={20} height={20} />
              ) : (
                <SettingsOff width={20} height={20} />
              );
            default:
              return null;
          }
        },
        tabBarActiveTintColor: themeColors.primary,
        tabBarInactiveTintColor: themeColors.gray,
      })}>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Discover" component={Discover} />
      <Tab.Screen name="Progress" component={Progress} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
