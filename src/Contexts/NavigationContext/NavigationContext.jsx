import { useNavigation } from '@react-navigation/native';
import { createContext, useContext, useEffect } from 'react';

const NavigationContext = createContext({
  navigation: null,
});

export const useNavigationContext = () => useContext(NavigationContext);

let navigation;

export const router_push = (...params) => {
  navigation.navigate(...params);
};

export const go_back = () => {
  navigation.goBack();
};

export function NavigationProvider(props) {
  const navi = useNavigation();

  useEffect(() => {
    navigation = navi;
  }, [navi]);

  return (
    <NavigationContext.Provider
      value={{
        navigation: navi,
      }}
    >
      {props.children}
    </NavigationContext.Provider>
  );
}
