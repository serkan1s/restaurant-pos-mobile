import CustomScrollView from '@/Components/_GlobalCompoents/Containers/CustomScrollView';
import CustomButton from '@/Components/_GlobalCompoents/CustomButton';
import CustomText from '@/Components/_GlobalCompoents/Text/CustomText';
import { View } from 'react-native';

const TableClear = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'space-between',
      }}
    >
      <CustomScrollView>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 16,
            paddingVertical: 6,
          }}
        >
          <CustomText text="Çay" />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 24 }}>
            <CustomText text="(3x15TL)" />
            <CustomText text="50 TL" fontWeight="bold" />
          </View>
        </View>
      </CustomScrollView>
      <View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 12,
            paddingVertical: 12,
          }}
        >
          <CustomText text="Toplam :" fontSize={20} />
          <CustomText text="250 TL" fontSize={20} fontWeight="bold" />
        </View>
        <CustomButton text={'Ödeme Alındı'} py={12} />
      </View>
    </View>
  );
};

export default TableClear;
