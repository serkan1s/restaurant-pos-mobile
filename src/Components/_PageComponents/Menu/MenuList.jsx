import HorizontalChipFilter from '@/Components/_GlobalCompoents/HorizontalChipFilter';
import CustomText from '@/Components/_GlobalCompoents/Text/CustomText';
import { useRef, useState } from 'react';
import { FlatList, View } from 'react-native';
import CustomCountAdd from './CustomCountAdd';

const MenuList = ({
  isReverse = false,
  menu = [
    {
      category: 'İçecek',
      products: [
        { name: 'Çay', price: 10 },
        { name: 'Kahve', price: 15 },
        { name: 'Meyve Suyu', price: 12 },
        { name: 'Soda', price: 8 },
        { name: 'Su', price: 5 },
      ],
    },
    {
      category: 'Yiyecek',
      products: [
        { name: 'Sandviç', price: 20 },
        { name: 'Kurabiye', price: 5 },
        { name: 'Pasta', price: 25 },
        { name: 'Börek', price: 15 },
        { name: 'Pizza', price: 30 },
      ],
    },
    {
      category: 'Tatlı',
      products: [
        { name: 'Baklava', price: 40 },
        { name: 'Künefe', price: 35 },
        { name: 'Sütlaç', price: 20 },
        { name: 'Kazandibi', price: 18 },
        { name: 'Dondurma', price: 10 },
      ],
    },
    {
      category: 'Atıştırmalık',
      products: [
        { name: 'Cips', price: 10 },
        { name: 'Çikolata', price: 8 },
        { name: 'Kuruyemiş', price: 15 },
        { name: 'Kraker', price: 7 },
        { name: 'Gofret', price: 5 },
      ],
    },
    {
      category: 'İçecek',
      products: [
        { name: 'Çay', price: 10 },
        { name: 'Kahve', price: 15 },
        { name: 'Meyve Suyu', price: 12 },
        { name: 'Soda', price: 8 },
        { name: 'Su', price: 5 },
      ],
    },
    {
      category: 'Yiyecek',
      products: [
        { name: 'Sandviç', price: 20 },
        { name: 'Kurabiye', price: 5 },
        { name: 'Pasta', price: 25 },
        { name: 'Börek', price: 15 },
        { name: 'Pizza', price: 30 },
      ],
    },
    {
      category: 'Tatlı',
      products: [
        { name: 'Baklava', price: 40 },
        { name: 'Künefe', price: 35 },
        { name: 'Sütlaç', price: 20 },
        { name: 'Kazandibi', price: 18 },
        { name: 'Dondurma', price: 10 },
      ],
    },
    {
      category: 'Atıştırmalık',
      products: [
        { name: 'Cips', price: 10 },
        { name: 'Çikolata', price: 8 },
        { name: 'Kuruyemiş', price: 15 },
        { name: 'Kraker', price: 7 },
        { name: 'Gofret', price: 5 },
      ],
    },
    {
      category: 'İçecek',
      products: [
        { name: 'Çay', price: 10 },
        { name: 'Kahve', price: 15 },
        { name: 'Meyve Suyu', price: 12 },
        { name: 'Soda', price: 8 },
        { name: 'Su', price: 5 },
      ],
    },
    {
      category: 'Yiyecek',
      products: [
        { name: 'Sandviç', price: 20 },
        { name: 'Kurabiye', price: 5 },
        { name: 'Pasta', price: 25 },
        { name: 'Börek', price: 15 },
        { name: 'Pizza', price: 30 },
      ],
    },
    {
      category: 'Tatlı',
      products: [
        { name: 'Baklava', price: 40 },
        { name: 'Künefe', price: 35 },
        { name: 'Sütlaç', price: 20 },
        { name: 'Kazandibi', price: 18 },
        { name: 'Dondurma', price: 10 },
      ],
    },
    {
      category: 'Atıştırmalık',
      products: [
        { name: 'Cips', price: 10 },
        { name: 'Çikolata', price: 8 },
        { name: 'Kuruyemiş', price: 15 },
        { name: 'Kraker', price: 7 },
        { name: 'Gofret', price: 5 },
      ],
    },
  ],
}) => {
  const [chipFilter, setChipFilter] = useState(0);
  const flatListRef = useRef(null);

  const categoryIndexMap = menu.reduce((acc, product, index) => {
    acc[index] = acc[index - 1] !== undefined ? acc[index - 1] + menu[index - 1].products.length : 0;
    return acc;
  }, {});

  const products = menu.flatMap((product) => product.products);

  const ITEM_HEIGHT = 70;

  const renderProduct = ({ item, index }) => (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingHorizontal: 16,
        paddingVertical: 16,
        height: ITEM_HEIGHT,
        borderTopWidth: index === 0 ? 1 : 0,
        borderBottomWidth: 1,
        borderColor: '#ddd',
        gap: 8,
      }}
    >
      <View style={{ flex: 1 }}>
        <CustomText text={item.name} fontSize={16} fontWeight="bold" color="#333" pb={4} />
        <CustomText
          text={
            item.description ||
            'Gelişmiş ses teknolojisiyle donatılmış, uzun pil ömrü ve konforlu tasarımıyla müzik dinlemeyi bir üst seviyeye taşıyan kulaklık. Hem spor yaparken hem de günlük kullanımda rahatlıkla kullanabilirsiniz.'
          }
          fontSize={14}
          color="#777"
          pb={8}
          numberOfLines={2}
        />
      </View>
      <View
        style={{
          gap: 4,
          justifyContent: 'center',
          alignItems: 'flex-end',
        }}
      >
        <CustomText text={`${item.price} TL`} fontSize={16} fontWeight="bold" color="#e91e63" />
        <CustomCountAdd />
      </View>
    </View>
  );

  // Kategori değiştirildiğinde scroll işlemi
  const handleCategoryChange = (index) => {
    setChipFilter(index);
    if (flatListRef.current) {
      const position = categoryIndexMap[index] * ITEM_HEIGHT;
      flatListRef.current.scrollToOffset({ offset: position, animated: false });
    }
  };

  // Scroll eventinde kategori tespit etme
  const handleScroll = (event) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const currentIndex =
      Object.keys(categoryIndexMap)
        .reverse()
        .find((key) => offsetY >= categoryIndexMap[key] * ITEM_HEIGHT) || 0;
    setChipFilter(Number(currentIndex));
  };

  return (
    <View style={{ flex: 1 }}>
      {!isReverse && (
        <HorizontalChipFilter
          filtersArray={menu.map((e) => e.category)}
          chipFilter={chipFilter}
          setChipFilter={handleCategoryChange}
          isVariantTab={true}
          isReverse={false}
        />
      )}

      <FlatList
        ref={flatListRef}
        style={{ flex: 1 }}
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item, index) => item.name + '-' + index}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        getItemLayout={(data, index) => ({
          length: ITEM_HEIGHT,
          offset: ITEM_HEIGHT * index,
          index,
        })}
      />
      {isReverse && (
        <HorizontalChipFilter
          filtersArray={menu.map((e) => e.category)}
          chipFilter={chipFilter}
          setChipFilter={handleCategoryChange}
          isVariantTab={true}
          isReverse={true}
        />
      )}
    </View>
  );
};

export default MenuList;
