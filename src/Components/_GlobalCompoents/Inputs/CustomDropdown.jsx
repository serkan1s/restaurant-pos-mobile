import CustomText from '@/Components/_GlobalCompoents/Text/CustomText';
import colors from '@/Constants/Theme/colors';
import sizing from '@/Constants/Theme/sizing';
import { View } from 'react-native';
import SelectDropdown from 'react-native-select-dropdown';
import CustomIcon from '../CustomIcon';

const CustomDropdown = ({ data }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <SelectDropdown
      data={data}
      onSelect={(selectedItem, index) => {
        console.log('Selected Item:', selectedItem);
      }}
      renderButton={(selectedItem, isOpened) => (
        <View
          style={{
            height: 46,
            backgroundColor: colors.custom.white,
            borderRadius: sizing.borderRadius.sm,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: 12,
            borderWidth: 1,
            borderColor: colors.muted[400],
          }}
        >
          <CustomText
            text={(selectedItem && selectedItem.title) || 'Masa Seç'}
            fontSize={18}
            fontWeight="500"
            color="#151E26"
            style={{ flex: 1 }}
          />
          <CustomIcon name={isOpened ? 'arrow-drop-up' : 'arrow-drop-down'} type={2} size={32} />
        </View>
      )}
      renderItem={(item, index, isSelected) => (
        <View
          style={{
            width: '100%',
            paddingHorizontal: 12,
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 8,
            ...(isSelected && { backgroundColor: '#D2D9DF' }),
          }}
        >
          <CustomText text={item.title} fontSize={18} fontWeight="500" color="#151E26" />
        </View>
      )}
      showsVerticalScrollIndicator={false}
      dropdownStyle={{
        backgroundColor: colors.custom.white,
        borderRadius: 8,
      }}
    />
  </View>
);

export default CustomDropdown;
