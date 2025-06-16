import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import {useSelector} from 'react-redux';
import {Picker} from '@react-native-picker/picker';
import {AnimatedCircularProgress} from 'react-native-circular-progress';
import {BarChart} from 'react-native-chart-kit';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import Clock from '../../assets/svgs/Clock.svg';
import Mic from '../../assets/svgs/Mic.svg';
import Edit from '../../assets/svgs/Edit.svg';
import themeColors from '../../constants/colors';
import CustomHeader from '../../components/CustomHeader';

const Progress = () => {
  const theme = useSelector(state => state.theme.theme);
  const colors = themeColors[theme];
  const styles = getStyles(colors);

  const [activeTab, setActiveTab] = useState('Day');
  const [showEdit, setShowEdit] = useState(false);
  const [mode, setMode] = useState('Unguided');
  const [hour, setHour] = useState('08');
  const [minute, setMinute] = useState('27');

  const hours = [...Array(24).keys()].map(i => i.toString().padStart(2, '0'));
  const minutes = [...Array(60).keys()].map(i => i.toString().padStart(2, '0'));

  const SessionCard = ({title, duration, icon, image}) => (
    <View style={styles.sessionCard}>
      <Image source={image} style={styles.sessionImage} />
      <View style={styles.sessionDetails}>
        <Text style={styles.sessionTitle}>{title}</Text>
        <View style={styles.iconRow}>
          {icon}
          <Text style={styles.sessionSub}> • {duration}</Text>
        </View>
      </View>
      <Edit
        width={wp('5%')}
        height={wp('5%')}
        onPress={() => setShowEdit(true)}
      />
    </View>
  );

  const ChartSection = ({title, labels, data}) => (
    <View style={styles.chartCard}>
      <Text style={styles.chartDate}>{title}</Text>
      <BarChart
        data={{labels, datasets: [{data}]}}
        width={wp('90%')}
        height={hp('25%')}
        fromZero
        showBarTops={false}
        withInnerLines
        chartConfig={{
          backgroundGradientFrom: colors.buttongray,
          backgroundGradientTo: colors.buttongray,
          decimalPlaces: 0,
          barPercentage: 0.6,
          fillShadowGradient: colors.primary,
          fillShadowGradientOpacity: 1,
          color: () => colors.primary,
          labelColor: () => colors.gray,
          propsForBackgroundLines: {
            strokeDasharray: '0',
            stroke: colors.selected,
          },
        }}
        style={{
          marginTop: hp('1%'),
          borderRadius: 14,
          paddingRight: wp('4%'),
        }}
      />
    </View>
  );

  const renderEditSession = () => (
    <ScrollView contentContainerStyle={{padding: wp('5%')}}>
      <TouchableOpacity onPress={() => setShowEdit(false)}>
        <Text style={{color: colors.text, fontSize: wp('5%')}}>{'< Back'}</Text>
      </TouchableOpacity>

      <Image
        source={require('../../assets/images/focus.png')}
        style={{
          width: wp('40%'),
          height: wp('40%'),
          borderRadius: 12,
          alignSelf: 'center',
          marginTop: hp('2%'),
        }}
      />
      <Text style={styles.sessionTitleCenter}>Lion’s breath</Text>
      <Text style={styles.sessionSubCenter}>Sleep meditation</Text>

      <View style={styles.tabsWrapper}>
        {['Guided', 'Unguided'].map(t => (
          <TouchableOpacity
            key={t}
            onPress={() => setMode(t)}
            style={[styles.tabItem, mode === t && styles.activeTabItem]}>
            <Text
              style={[
                styles.tabItemText,
                mode === t && styles.activeTabItemText,
              ]}>
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={[styles.sectionTitle, {marginTop: hp('2%')}]}>
        Session Duration
      </Text>
      <View style={styles.pickerRow}>
        <Picker
          selectedValue={hour}
          onValueChange={setHour}
          itemStyle={{color: colors.text}}
          style={{width: wp('25%')}}>
          {hours.map(h => (
            <Picker.Item label={h} value={h} key={h} />
          ))}
        </Picker>
        <Picker
          selectedValue={minute}
          onValueChange={setMinute}
          itemStyle={{color: colors.text}}
          style={{width: wp('25%')}}>
          {minutes.map(m => (
            <Picker.Item label={m} value={m} key={m} />
          ))}
        </Picker>
        <Text style={styles.minText}>MIN</Text>
      </View>

      <TouchableOpacity style={styles.saveBtn}>
        <Text style={styles.saveBtnText}>Save changes</Text>
      </TouchableOpacity>

      <TouchableOpacity style={{marginTop: hp('2%')}}>
        <Text style={styles.deleteText}>Delete session</Text>
      </TouchableOpacity>
    </ScrollView>
  );

  const renderTabContent = () => {
    if (showEdit) return renderEditSession();

    switch (activeTab) {
      case 'Day':
        return (
          <ScrollView contentContainerStyle={{paddingBottom: hp('10%')}}>
            <View style={styles.progressCard}>
              <Text style={styles.dateText}>Nov 29, 2023</Text>
              <AnimatedCircularProgress
                size={wp('35%')}
                width={8}
                fill={34}
                tintColor={colors.primary}
                backgroundColor={colors.selected}
                backgroundWidth={4}
                rotation={0}
                lineCap="round">
                {fill => (
                  <Text style={styles.percentText}>{`${Math.round(
                    fill,
                  )}%`}</Text>
                )}
              </AnimatedCircularProgress>
            </View>

            <View style={styles.sessionsSection}>
              <View style={styles.sessionsHeader}>
                <Text style={styles.sectionTitle}>Daily sessions</Text>
                <Text style={styles.sectionDuration}>4:27 min</Text>
              </View>

              <SessionCard
                title="Lion’s breath"
                duration="02:27 min"
                icon={<Mic width={wp('4.5%')} height={wp('4.5%')} />}
                image={require('../../assets/images/focus.png')}
              />
              <SessionCard
                title="Gentle Rain"
                duration="02:00 min"
                icon={<Clock width={wp('4.5%')} height={wp('4.5%')} />}
                image={require('../../assets/images/sleep.png')}
              />
            </View>
          </ScrollView>
        );
      case 'Week':
        return (
          <ScrollView contentContainerStyle={{paddingBottom: hp('5%')}}>
            <ChartSection
              title="Nov 22–29, 2023"
              labels={['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']}
              data={[5, 4, 3, 8, 11, 10, 4]}
            />
          </ScrollView>
        );
      case 'Month':
        return (
          <ScrollView contentContainerStyle={{paddingBottom: hp('5%')}}>
            <ChartSection
              title="November 2023"
              labels={['01', '', '07', '', '14', '', '21', '', '27']}
              data={[
                10, 5, 2, 3, 11, 9, 10, 9, 6, 7, 4, 2, 5, 8, 9, 7, 5, 6, 8, 9,
                10, 7, 6, 8, 6, 4, 5, 3,
              ]}
            />
          </ScrollView>
        );
    }
  };

  return (
    <View style={styles.container}>
      <CustomHeader title="Progress" />
      <View style={styles.tabsWrapper}>
        {['Day', 'Week', 'Month'].map(tab => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[styles.tabItem, activeTab === tab && styles.activeTabItem]}>
            <Text
              style={[
                styles.tabItemText,
                activeTab === tab && styles.activeTabItemText,
              ]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {renderTabContent()}
    </View>
  );
};

const getStyles = colors =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.bg,
      paddingHorizontal: wp('5%'),
    },
    tabsWrapper: {
      backgroundColor: colors.buttongray,
      borderRadius: wp('8%'),
      flexDirection: 'row',
      padding: wp('2%'),
      marginBottom: hp('2.5%'),
      marginTop: hp('2%'),
    },
    tabItem: {
      flex: 1,
      paddingVertical: hp('1.2%'),
      borderRadius: wp('6%'),
      alignItems: 'center',
    },
    activeTabItem: {
      backgroundColor: colors.primary,
    },
    tabItemText: {
      color: colors.text,
      fontSize: wp('4%'),
      fontWeight: '500',
    },
    activeTabItemText: {
      fontWeight: '600',
    },
    progressCard: {
      alignItems: 'center',
      padding: hp('2%'),
      backgroundColor: colors.buttongray,
      borderRadius: 16,
      marginBottom: hp('3%'),
    },
    dateText: {
      color: colors.text,
      fontSize: wp('4.2%'),
      marginBottom: hp('1.5%'),
    },
    percentText: {
      color: colors.primary,
      fontSize: wp('6%'),
      fontWeight: 'bold',
    },
    sessionsSection: {
      marginBottom: hp('3%'),
    },
    sessionsHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: hp('1.2%'),
    },
    sectionTitle: {
      color: colors.text,
      fontSize: wp('4.4%'),
      fontWeight: '600',
    },
    sectionDuration: {
      color: colors.gray,
      fontSize: wp('3.8%'),
    },
    sessionCard: {
      backgroundColor: colors.buttongray,
      flexDirection: 'row',
      alignItems: 'center',
      padding: hp('1.5%'),
      borderRadius: 14,
      marginBottom: hp('1.5%'),
    },
    sessionImage: {
      width: wp('12%'),
      height: wp('12%'),
      borderRadius: 10,
      marginRight: wp('4%'),
    },
    sessionDetails: {
      flex: 1,
    },
    sessionTitle: {
      color: colors.text,
      fontSize: wp('4.2%'),
      fontWeight: '600',
    },
    sessionSub: {
      color: colors.gray,
      fontSize: wp('3.5%'),
    },
    iconRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: hp('0.3%'),
    },
    chartCard: {
      backgroundColor: colors.buttongray,
      borderRadius: 18,
      paddingVertical: hp('2.5%'),
      paddingHorizontal: wp('4%'),
      alignItems: 'center',
      marginBottom: hp('3%'),
    },
    chartDate: {
      color: colors.text,
      fontSize: wp('4.2%'),
      fontWeight: '500',
      marginBottom: hp('1%'),
    },
    pickerRow: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
      marginTop: hp('2%'),
    },
    saveBtn: {
      backgroundColor: colors.primary,
      paddingVertical: hp('1.8%'),
      borderRadius: 12,
      marginTop: hp('3%'),
    },
    saveBtnText: {
      textAlign: 'center',
      color: colors.text,
      fontSize: wp('4.4%'),
      fontWeight: '600',
    },
    sessionTitleCenter: {
      textAlign: 'center',
      fontSize: wp('5%'),
      fontWeight: 'bold',
      color: colors.text,
      marginTop: hp('2%'),
    },
    sessionSubCenter: {
      textAlign: 'center',
      fontSize: wp('3.5%'),
      color: colors.gray,
    },
    minText: {
      color: colors.gray,
      fontSize: wp('4%'),
      marginTop: hp('2%'),
    },
    deleteText: {
      textAlign: 'center',
      color: '#EF4444',
      fontSize: wp('4%'),
    },
  });

export default Progress;
