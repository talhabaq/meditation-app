import React, {useState} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ImageBackground,
  Modal,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {useSelector} from 'react-redux';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import SearchIcon from '../../assets/svgs/Search.svg';
import FilterIcon from '../../assets/svgs/Filter.svg';
import Cactus from '../../assets/svgs/Cactus.svg';
import Slider from '@react-native-community/slider';
import themeColors from '../../constants/colors';

const DATA = [
  {
    id: '1',
    title: 'Focus',
    sessions: 26,
    image: require('../../assets/images/focus.png'),
  },
  {
    id: '2',
    title: 'Sleep',
    sessions: 12,
    image: require('../../assets/images/sleep.png'),
  },
  {
    id: '3',
    title: 'Relaxation',
    sessions: 12,
    image: require('../../assets/images/relax.png'),
  },
  {
    id: '4',
    title: 'Music',
    sessions: 65,
    image: require('../../assets/images/music.png'),
  },
  {
    id: '5',
    title: 'Wisdom',
    sessions: 11,
    image: require('../../assets/images/wisdom.png'),
  },
  {
    id: '6',
    title: 'Lo Fi',
    sessions: 32,
    image: require('../../assets/images/sitali.png'),
  },
  {
    id: '7',
    title: 'Nature',
    sessions: 52,
    image: require('../../assets/images/nature.png'),
  },
  {
    id: '8',
    title: 'Binural',
    sessions: 18,
    image: require('../../assets/images/binaural.png'),
  },
  {
    id: '9',
    title: 'Sunset',
    sessions: 21,
    image: require('../../assets/images/sunset.png'),
  },
  {
    id: '10',
    title: 'Jazz',
    sessions: 19,
    image: require('../../assets/images/jazz.png'),
  },
];

const suggestions = [
  'Relaxation',
  'Breathing',
  'Focus',
  'Nature',
  'Energy',
  'Peace',
];

const Discover = () => {
  const theme = useSelector(state => state.theme.theme);
  const colors = themeColors[theme];
  const styles = getStyles(colors);
  const modalStyles = getModalStyles(colors);

  const [searchText, setSearchText] = useState('');
  const [isModalVisible, setModalVisible] = useState(false);
  const [intensity, setIntensity] = useState('Beginner');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [durationRange, setDurationRange] = useState({min: 5, max: 20});

  const filteredData = DATA.filter(item =>
    item.title.toLowerCase().includes(searchText.toLowerCase()),
  );

  const toggleModal = () => setModalVisible(!isModalVisible);

  const handleCategoryToggle = cat => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat],
    );
  };

  const renderItem = ({item}) => (
    <ImageBackground
      source={item.image}
      style={styles.card}
      imageStyle={styles.cardImage}>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardSubtitle}>{item.sessions} sessions</Text>
    </ImageBackground>
  );

  return (
    <View style={styles.container}>
      <CustomInput
        placeholder="What do you want to listen?"
        value={searchText}
        onChangeText={setSearchText}
        leftIcon={SearchIcon}
        rightIcon={FilterIcon}
        onRightIconPress={toggleModal}
      />

      <Text style={styles.browseText}>Browse all</Text>

      {filteredData.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Cactus width={wp('30%')} height={hp('20%')} />
          <Text style={styles.emptyTitle}>We’re sorry</Text>
          <Text style={styles.emptySubtitle}>We can’t find anything.</Text>

          <View style={styles.suggestionsContainer}>
            <Text style={styles.suggestionLabel}>Try searching for:</Text>
            <View style={styles.suggestionList}>
              {suggestions.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.suggestionTag}
                  onPress={() => setSearchText(item)}>
                  <Text style={styles.suggestionText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <CustomButton
            title="Search"
            onPress={() => setSearchText('')}
            btnStyle={{marginTop: hp(5)}}
          />
        </View>
      ) : (
        <FlatList
          data={filteredData}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          numColumns={2}
          contentContainerStyle={styles.listContainer}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Filter Modal */}
      <Modal
        transparent
        visible={isModalVisible}
        animationType="fade"
        onRequestClose={toggleModal}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView contentContainerStyle={{paddingBottom: hp('5%')}}>
              <TouchableOpacity onPress={toggleModal} style={styles.modalClose}>
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>

              <Text style={modalStyles.label}>Intensity:</Text>
              <View style={modalStyles.row}>
                {['Beginner', 'Intermediate', 'Advanced'].map(level => (
                  <TouchableOpacity
                    key={level}
                    onPress={() => setIntensity(level)}
                    style={[
                      modalStyles.tag,
                      intensity === level && modalStyles.activeTag,
                    ]}>
                    <Text
                      style={[
                        modalStyles.tagText,
                        intensity === level && modalStyles.activeTagText,
                      ]}>
                      {level}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={[modalStyles.label, {marginTop: hp('2%')}]}>
                Best for:
              </Text>
              <View style={modalStyles.row}>
                {[
                  'All',
                  'Relaxation',
                  'Breathing',
                  'Focus',
                  'Nature',
                  'Healing',
                  'Energy',
                  'Peace',
                  'Sleep',
                  'Love',
                  'Relief',
                  'Creativity',
                ].map(cat => (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => handleCategoryToggle(cat)}
                    style={[
                      modalStyles.tag,
                      selectedCategories.includes(cat) && modalStyles.activeTag,
                    ]}>
                    <Text
                      style={[
                        modalStyles.tagText,
                        selectedCategories.includes(cat) &&
                          modalStyles.activeTagText,
                      ]}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={[modalStyles.label, {marginTop: hp('3%')}]}>
                Duration: {durationRange.min}–{durationRange.max} min
              </Text>
              <View style={modalStyles.sliderRow}>
                <Slider
                  style={{width: '100%', height: 40}}
                  minimumValue={0}
                  maximumValue={40}
                  step={1}
                  value={durationRange.min}
                  minimumTrackTintColor={colors.primary}
                  maximumTrackTintColor={colors.gray}
                  onValueChange={val =>
                    setDurationRange({...durationRange, min: val})
                  }
                />
                <Slider
                  style={{width: '100%', height: 40}}
                  minimumValue={durationRange.min}
                  maximumValue={40}
                  step={1}
                  value={durationRange.max}
                  minimumTrackTintColor={colors.primary}
                  maximumTrackTintColor={colors.gray}
                  onValueChange={val =>
                    setDurationRange({...durationRange, max: val})
                  }
                />
              </View>

              <CustomButton title="Apply Filter" onPress={toggleModal} />

              <TouchableOpacity
                onPress={() => {
                  setSelectedCategories([]);
                  setDurationRange({min: 5, max: 20});
                  setIntensity('Beginner');
                }}>
                <Text style={modalStyles.clearText}>Clear filter</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const getStyles = colors =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.bg,
      paddingTop: hp('5%'),
    },
    browseText: {
      color: colors.text,
      fontSize: wp('4.5%'),
      fontWeight: 'bold',
      paddingHorizontal: wp('5%'),
      marginBottom: hp('1%'),
    },
    listContainer: {
      paddingHorizontal: wp('4%'),
      paddingBottom: hp('2%'),
    },
    row: {
      justifyContent: 'space-between',
    },
    card: {
      width: wp('42%'),
      height: hp('17%'),
      borderRadius: wp('4%'),
      overflow: 'hidden',
      marginBottom: hp('2%'),
      padding: wp('3%'),
      justifyContent: 'space-between',
    },
    cardImage: {
      resizeMode: 'cover',
      borderRadius: wp('4%'),
    },
    cardTitle: {
      color: colors.text,
      fontSize: wp('4.2%'),
      fontWeight: 'bold',
    },
    cardSubtitle: {
      color: colors.gray,
      fontSize: wp('3.5%'),
    },
    emptyContainer: {
      alignItems: 'center',
      paddingHorizontal: wp('6%'),
      marginTop: hp('5%'),
    },
    emptyTitle: {
      fontSize: wp('6%'),
      fontWeight: 'bold',
      color: colors.text,
      marginTop: hp('2%'),
    },
    emptySubtitle: {
      fontSize: wp('4%'),
      color: colors.gray,
      marginBottom: hp('3%'),
    },
    suggestionsContainer: {
      width: '100%',
      marginTop: hp('5%'),
    },
    suggestionLabel: {
      color: colors.gray,
      fontSize: wp('4%'),
      marginBottom: hp('1%'),
    },
    suggestionList: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    suggestionTag: {
      backgroundColor: colors.buttongray,
      paddingVertical: hp('0.8%'),
      paddingHorizontal: wp('4%'),
      borderRadius: wp('3%'),
      margin: wp('1%'),
    },
    suggestionText: {
      color: colors.text,
      fontSize: wp('3.5%'),
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'flex-end',
    },
    modalContainer: {
      backgroundColor: colors.bg,
      borderTopLeftRadius: wp('6%'),
      borderTopRightRadius: wp('6%'),
      padding: wp('5%'),
      maxHeight: hp('80%'),
    },
    modalClose: {
      alignSelf: 'flex-end',
      marginBottom: hp('1%'),
      marginTop: hp('0.5%'),
    },
    modalCloseText: {
      color: colors.gray,
      fontSize: wp('6%'),
    },
  });

const getModalStyles = colors =>
  StyleSheet.create({
    label: {
      color: colors.text,
      fontSize: wp('4.5%'),
      marginBottom: hp('1%'),
    },
    row: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'flex-start',
      marginBottom: hp('1.5%'),
    },
    tag: {
      paddingVertical: hp('1%'),
      paddingHorizontal: wp('4%'),
      borderRadius: wp('4%'),
      backgroundColor: colors.buttongray,
      marginRight: wp('2%'),
      marginBottom: hp('1%'),
    },
    tagText: {
      color: colors.text,
      fontSize: wp('3.5%'),
    },
    activeTag: {
      backgroundColor: colors.primary,
    },
    activeTagText: {
      color: '#fff',
      fontWeight: 'bold',
    },
    sliderRow: {
      marginTop: hp('1%'),
    },
    clearText: {
      color: colors.gray,
      fontSize: wp('4%'),
      textAlign: 'center',
      marginTop: hp('1.5%'),
      textDecorationLine: 'underline',
    },
  });

export default Discover;
