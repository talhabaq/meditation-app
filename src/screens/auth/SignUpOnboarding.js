import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {AnimatedCircularProgress} from 'react-native-circular-progress';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {lightTheme, darkTheme} from '../../constants/colors';

import CustomCheckItem from '../../components/CustomCheckItem';
import CustomButton from '../../components/CustomButton';
import CustomHeader from '../../components/CustomHeader';
import CheckOn from '../../assets/svgs/CheckOn.svg';
import CheckOff from '../../assets/svgs/CheckOff.svg';

const SignUpOnboarding = () => {
  const navigation = useNavigation();
  const theme = useSelector(state => state.theme.theme);
  const themeColors = theme === 'dark' ? darkTheme : lightTheme;

  const [step, setStep] = useState(1);
  const [selectedGoals, setSelectedGoals] = useState([]);
  const [selectedExperiences, setSelectedExperiences] = useState([]);
  const [meditationExperience, setMeditationExperience] = useState('');
  const [mindfulMinutes, setMindfulMinutes] = useState(6);
  const [progress, setProgress] = useState(0);
  const [currentTask, setCurrentTask] = useState(0);

  useEffect(() => {
    if (step === 5) {
      let value = 0;
      const interval = setInterval(() => {
        if (value < 100) {
          value += 5;
          setProgress(value);
          if (value === 30) setCurrentTask(1);
          if (value === 60) setCurrentTask(2);
          if (value === 100) setCurrentTask(3);
        } else {
          clearInterval(interval);
          setTimeout(() => {
            navigation.navigate('Dashboard');
          }, 1500);
        }
      }, 200);
      return () => clearInterval(interval);
    }
  }, [step]);

  const toggleSelection = (item, selectedList, setSelectedList) => {
    if (selectedList.includes(item)) {
      setSelectedList(selectedList.filter(i => i !== item));
    } else {
      setSelectedList([...selectedList, item]);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <Text style={[styles.title, {color: themeColors.text}]}>
              What would you like to achieve?
            </Text>
            {['Relax more', 'Sleep Better', 'Learn to meditate'].map(goal => (
              <TouchableOpacity
                key={goal}
                style={[
                  styles.optionBox,
                  {
                    backgroundColor: selectedGoals.includes(goal)
                      ? themeColors.selected
                      : themeColors.buttongray,
                  },
                ]}
                onPress={() =>
                  toggleSelection(goal, selectedGoals, setSelectedGoals)
                }>
                <Text style={[styles.optionText, {color: themeColors.text}]}>
                  {goal}
                </Text>
              </TouchableOpacity>
            ))}
          </>
        );

      case 2:
        return (
          <>
            <Text style={[styles.title, {color: themeColors.text}]}>
              Do you experience any of following?
            </Text>
            {[
              'Restless',
              'Anxiety',
              'Difficulty to concentrate',
              'Difficulty falling asleep',
            ].map(item => (
              <CustomCheckItem
                key={item}
                checked={selectedExperiences.includes(item)}
                onPress={() =>
                  toggleSelection(
                    item,
                    selectedExperiences,
                    setSelectedExperiences,
                  )
                }>
                {item}
              </CustomCheckItem>
            ))}
          </>
        );

      case 3:
        return (
          <>
            <Text style={[styles.title, {color: themeColors.text}]}>
              Do you have experience with meditation?
            </Text>
            {['Yes', 'No', 'A bit'].map(option => (
              <CustomCheckItem
                key={option}
                checked={meditationExperience === option}
                onPress={() => setMeditationExperience(option)}>
                {option}
              </CustomCheckItem>
            ))}
          </>
        );

      case 4:
        return (
          <>
            <Text style={[styles.title, {color: themeColors.text}]}>
              How many mindful minutes would you like to have in a day?
            </Text>
            <View style={styles.minutesRow}>
              {[4, 5, 6, 7, 8].map(min => (
                <TouchableOpacity
                  key={min}
                  style={[
                    styles.minuteBox,
                    {
                      backgroundColor:
                        mindfulMinutes === min
                          ? themeColors.primary
                          : themeColors.buttongray,
                    },
                  ]}
                  onPress={() => setMindfulMinutes(min)}>
                  <Text style={[styles.minuteText, {color: themeColors.text}]}>
                    {min}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        );

      case 5:
        return (
          <View style={styles.progressContainer}>
            <Text style={[styles.progressTitle, {color: themeColors.text}]}>
              Thank you for sharing
            </Text>
            <Text style={[styles.progressSubText, {color: themeColors.text}]}>
              We are taking your data to{'\n'}create personalized app
              experience.
            </Text>

            <AnimatedCircularProgress
              size={wp('60%')}
              width={wp('4%')}
              fill={progress}
              tintColor={themeColors.primary}
              backgroundColor={themeColors.buttongray}
              duration={1000}
              style={{marginVertical: hp('5%')}}>
              {fill => (
                <Text
                  style={[styles.progressPercent, {color: themeColors.text}]}>
                  {`${Math.round(fill)}%`}
                </Text>
              )}
            </AnimatedCircularProgress>

            <View style={styles.taskList}>
              {[
                'Analyzing answers',
                'Performing calculations',
                'Preparing suggestions......',
              ].map((task, i) => (
                <View key={i} style={styles.taskRow}>
                  <View style={styles.taskIcon}>
                    {currentTask > i ? (
                      <CheckOn width={wp('4.5%')} height={wp('4.5%')} />
                    ) : (
                      <CheckOff width={wp('4.5%')} height={wp('4.5%')} />
                    )}
                  </View>
                  <Text style={[styles.taskText, {color: themeColors.text}]}>
                    {task}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        );

      default:
        return null;
    }
  };

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
  };

  return (
    <View style={[styles.container, {backgroundColor: themeColors.bg}]}>
      <CustomHeader title="My goals" />

      {step < 6 && (
        <View style={styles.progressBarContainer}>
          <View
            style={[
              styles.progressBar,
              {
                width: `${
                  step === 1
                    ? 10
                    : step === 2
                    ? 30
                    : step === 3
                    ? 50
                    : step === 4
                    ? 70
                    : 100
                }%`,
                backgroundColor: themeColors.primary,
              },
            ]}
          />
        </View>
      )}

      <View style={styles.content}>{renderStep()}</View>

      {step < 5 && (
        <CustomButton
          title="Continue"
          onPress={handleNext}
          buttonStyle={{bottom: hp(5)}}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    marginHorizontal: wp('5%'),
  },
  title: {
    fontSize: wp('5%'),
    fontWeight: 'bold',
    marginBottom: hp('3%'),
    alignSelf: 'center',
    width: wp(45),
    textAlign: 'center',
  },
  optionBox: {
    padding: hp('3%'),
    borderRadius: wp('3%'),
    marginBottom: hp('2%'),
  },
  optionText: {
    fontSize: wp('4%'),
  },
  minutesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: hp('3%'),
  },
  minuteBox: {
    width: wp('12%'),
    height: wp('12%'),
    borderRadius: wp('2%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  minuteText: {
    fontSize: wp('4.5%'),
  },
  progressBarContainer: {
    height: hp('0.8%'),
    borderRadius: wp('2%'),
    overflow: 'hidden',
    marginBottom: hp('3%'),
  },
  progressBar: {
    height: '100%',
  },
  progressContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp('6%'),
  },
  progressTitle: {
    fontSize: wp('5.2%'),
    fontWeight: 'bold',
    marginBottom: hp('1.5%'),
    textAlign: 'center',
  },
  progressSubText: {
    fontSize: wp('3.5%'),
    textAlign: 'center',
  },
  progressPercent: {
    fontSize: wp('10%'),
    fontWeight: 'bold',
  },
  taskList: {
    marginTop: hp('4%'),
    width: '100%',
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  taskIcon: {
    marginRight: wp('3%'),
  },
  taskText: {
    fontSize: wp('4%'),
  },
});

export default SignUpOnboarding;
