import { useEffect, useRef, useState } from 'react';
import { Animated, View } from 'react-native';

const CustomAccordion = ({ children, expanded, setExpanded, reCalcHeight, backgroundColor = 'white' }) => {
  const [contentHeight, setContentHeight] = useState(0);
  const animationValue = useRef(new Animated.Value(0)).current;
  const viewRef = useRef(null);

  useEffect(() => {
    calcHeight();
  }, [viewRef.current]);

  useEffect(() => {
    if (reCalcHeight) {
      const newHeight = calcHeight();
      if (!newHeight || newHeight === contentHeight) {
        setTimeout(() => {
          calcHeight();
        }, 300);
      }
    }
  }, [reCalcHeight, children]);

  const calcHeight = () => {
    if (viewRef.current) {
      viewRef.current.measure((x, y, width, height, pageX, pageY) => {
        if (contentHeight !== height) {
          setContentHeight(height || 0);
          return height;
        }
      });
    }
  };

  const toggleAccordion = () => {
    if (!expanded) {
      Animated.timing(animationValue, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(animationValue, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  };

  useEffect(() => {
    toggleAccordion();
  }, [expanded]);

  return (
    <Animated.View
      style={[
        {
          overflow: 'hidden',
          position: 'relative',
          height: animationValue.interpolate({
            inputRange: [0, 1],
            outputRange: [0, contentHeight],
          }),
        },
      ]}
    >
      <View
        ref={viewRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          backgroundColor: backgroundColor,
        }}
      >
        {children}
      </View>
    </Animated.View>
  );
};

export default CustomAccordion;
