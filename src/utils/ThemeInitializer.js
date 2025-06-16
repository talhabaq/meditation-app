import React, {useEffect} from 'react';
import {useColorScheme} from 'react-native';
import {useDispatch} from 'react-redux';
import {setLight, setDark} from '../redux/themeSlice';

const ThemeInitializer = ({children}) => {
  const scheme = useColorScheme(); // returns 'light' or 'dark'
  const dispatch = useDispatch();

  useEffect(() => {
    if (scheme === 'dark') {
      dispatch(setDark());
    } else {
      dispatch(setLight());
    }
  }, [scheme]);

  return children;
};

export default ThemeInitializer;
