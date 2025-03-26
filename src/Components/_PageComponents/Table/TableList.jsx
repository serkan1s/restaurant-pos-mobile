import CustomText from '@/Components/_GlobalCompoents/Text/CustomText';
import colors from '@/Constants/Theme/colors';
import sizing from '@/Constants/Theme/sizing';
import { router_push } from '@/Contexts/NavigationContext/NavigationContext';
import { FlatList, TouchableOpacity, View } from 'react-native';

const TableList = ({ tables }) => {
  const renderItem = ({ item }) => (
    <View
      style={{
        width: '50%',
      }}
    >
      <TouchableOpacity
        onPress={() => {
          router_push('TableDetail', { table: item });
        }}
        activeOpacity={0.8}
        style={{
          flex: 1,
          margin: 6,
        }}
      >
        <View
          style={{
            flex: 1,
            padding: 20,
            borderRadius: sizing.borderRadius.md,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: item.dolu ? colors.red[200] : colors.green[200],
            borderColor: item.dolu ? colors.red[600] : colors.green[600],
            borderWidth: 2,
          }}
        >
          <CustomText text={item.name} color="black" fontWeight="bold" />
          {item.dolu ? (
            <CustomText text={`${item.urunSayisi} ürün | ${item.tutar} ₺`} color="black" fontWeight="bold" />
          ) : (
            <CustomText text="Boş" color="black" fontWeight="bold" />
          )}
        </View>
      </TouchableOpacity>
    </View>
  );

  return (
    <FlatList
      scrollEnabled={false}
      data={tables}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      numColumns={2}
      contentContainerStyle={{ paddingHorizontal: 12 }}
    />
  );
};

export default TableList;
