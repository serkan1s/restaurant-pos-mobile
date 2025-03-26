import colors from '@/Constants/Theme/colors';
import sizing from '@/Constants/Theme/sizing';

import CustomText from '@/Components/_GlobalCompoents/Text/CustomText';
import { useEffect, useRef, useState } from 'react';
import { ScrollView, TouchableOpacity, View, useWindowDimensions } from 'react-native';

const HorizontalChipFilter = ({
  filtersArray,
  chipFilter,
  setChipFilter,
  pt,
  pb,
  px,
  scrollEnabled = true,
  center = false,
  chipPx = 32,
  isVariantTab = false,
  isReverse = false,
}) => {
  const scrollRef = useRef(null);
  const { width } = useWindowDimensions();

  // Öğelerin genişlikleri ve pozisyonları
  const [itemLayouts, setItemLayouts] = useState([]);

  const handleLayout = (event, index) => {
    const { x, width: itemWidth } = event.nativeEvent.layout;
    setItemLayouts((prevLayouts) => [
      ...prevLayouts.slice(0, index),
      { x, width: itemWidth },
      ...prevLayouts.slice(index + 1),
    ]);
  };

  const scrollToIndex = (index) => {
    const item = itemLayouts[index];
    if (item) {
      const scrollX = item.x - (width - item.width) / 2; // Merkezi kaydırmak için
      scrollRef.current?.scrollTo({ x: scrollX, animated: true });
    }
  };

  useEffect(() => {
    scrollToIndex(chipFilter); // chipFilter değiştiğinde kaydırma işlemi
  }, [chipFilter]);

  return (
    <ScrollView
      horizontal
      scrollEnabled={scrollEnabled}
      showsHorizontalScrollIndicator={false}
      ref={scrollRef}
      style={{ flexGrow: 0 }}
      contentContainerStyle={{
        flex: scrollEnabled ? 0 : 1,
        paddingHorizontal: px ? 16 : 0,
        paddingTop: pt ? 16 : 0,
        paddingBottom: pb ? 16 : 0,
      }}
    >
      {isVariantTab ? (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            flex: 1,
            justifyContent: center ? 'center' : 'flex-start',
          }}
        >
          {filtersArray.map((item, index) => (
            <TouchableOpacity
              key={index}
              activeOpacity={0.8}
              onPress={() => {
                setChipFilter(index);
                scrollToIndex(index);
              }}
              onLayout={(event) => handleLayout(event, index)} // onLayout ile her öğenin yerini alıyoruz
            >
              <View
                style={{
                  backgroundColor: colors.custom.transparentLight(0.75),
                  borderBottomWidth: isReverse ? 0 : index === chipFilter ? 3 : 0,
                  borderTopWidth: !isReverse ? 0 : index === chipFilter ? 3 : 0,
                  borderColor: colors.custom.main_color,
                  paddingHorizontal: chipPx,
                  paddingVertical: 16,
                }}
              >
                <CustomText
                  text={item}
                  fontWeight={600}
                  fontSize={15}
                  color="black"
                  opacity={index === chipFilter ? 1 : 0.8}
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View
          style={{
            flexDirection: 'row',
            gap: 8,
            alignItems: 'center',
            flex: 1,
            justifyContent: center ? 'center' : 'flex-start',
          }}
        >
          {filtersArray.map((item, index) => (
            <TouchableOpacity
              key={index}
              activeOpacity={0.8}
              onPress={() => {
                setChipFilter(index);
                scrollToIndex(index);
              }}
              onLayout={(event) => handleLayout(event, index)} // onLayout ile her öğenin yerini alıyoruz
            >
              <View
                style={{
                  backgroundColor: index === chipFilter ? colors.custom.main_color : 'white',
                  borderWidth: 1,
                  borderColor: colors.custom.main_color,
                  paddingHorizontal: chipPx,
                  paddingVertical: 8,
                  borderRadius: sizing.borderRadius.full,
                }}
              >
                <CustomText
                  text={item}
                  fontWeight={600}
                  fontSize={15}
                  color={index === chipFilter ? 'white' : 'black'}
                  opacity={index === chipFilter ? 1 : 0.8}
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </ScrollView>
  );
};

export default HorizontalChipFilter;
