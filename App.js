import React from 'react';
import {Provider} from 'react-redux';
import store from './src/redux/store';
import RootNavigator from './src/navigation/RootNavigator';
import ThemeInitializer from './src/utils/ThemeInitializer';

const App = () => {
  return (
    <Provider store={store}>
      <ThemeInitializer>
        <RootNavigator />
      </ThemeInitializer>
    </Provider>
  );
};

export default App;
