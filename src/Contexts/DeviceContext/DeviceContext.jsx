import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Dimensions } from 'react-native';
import get_breakpoint from '../../Utils/Sizing/get_breakpoint';

const DeviceContext = createContext({
  breakpoint: null,
  device_width: null,
  device_height: null,
});

export const useDeviceContext = () => useContext(DeviceContext);

export function DeviceProvider(props) {
  const [breakpoint, setBreakpoint] = useState(get_breakpoint(Dimensions.get('window').width));
  const [deviceWidth, setDeviceWidth] = useState(Dimensions.get('window').width);
  const [deviceHeight, setDeviceHeight] = useState(Dimensions.get('window').height);

  const onChange = useCallback(
    ({ window }) => {
      const newWidth = window.width;
      const newHeight = window.height;

      // Only update if necessary
      setDeviceWidth(newWidth);
      setDeviceHeight(newHeight);

      const newBreakpoint = get_breakpoint(newWidth);
      if (newBreakpoint !== breakpoint) {
        setBreakpoint(newBreakpoint);
      }
    },
    [breakpoint],
  );

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', onChange);
    return () => {
      subscription?.remove();
    };
  }, [onChange]);

  return (
    <DeviceContext.Provider
      value={{
        breakpoint: breakpoint,
        device_width: deviceWidth,
        device_height: deviceHeight,
      }}
    >
      {props.children}
    </DeviceContext.Provider>
  );
}
