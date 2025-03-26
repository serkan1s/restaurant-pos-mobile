import CustomText from '@/Components/_GlobalCompoents/Text/CustomText';
import colors from '@/Constants/Theme/colors';
import sizing from '@/Constants/Theme/sizing';
import { Text, TouchableOpacity, View } from 'react-native';
import CustomIcon from '../../_GlobalCompoents/CustomIcon';

const CustomCount = ({ count, setCount, min = 1, max = 10 }) => {
  const increment = () => {
    if (count < max) {
      setCount(count + 1);
    }
  };

  const decrement = () => {
    if (count > min) {
      setCount(count - 1);
    }
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        borderWidth: 1,
        borderColor: colors.muted[400],
        borderRadius: sizing.borderRadius.full,
        overflow: 'hidden',
      }}
    >
      <TouchableOpacity
        activeOpacity={0.8}
        style={{
          height: 32,
          width: 50,
          justifyContent: 'center',
          alignItems: 'center',
          borderRightWidth: 1,
          borderColor: colors.muted[400],
        }}
        onPress={decrement}
        disabled={count <= min}
      >
        <CustomIcon name={'minus-thick'} color={count <= min ? colors.muted[300] : colors.red[400]} size={16} />
      </TouchableOpacity>
      <CustomText text={count} />

      <TouchableOpacity
        activeOpacity={0.8}
        style={{
          height: 32,
          width: 50,
          justifyContent: 'center',
          alignItems: 'center',
          borderLeftWidth: 1,
          borderColor: colors.muted[400],
        }}
        onPress={increment}
        disabled={count >= max}
      >
        <CustomIcon name={'plus-thick'} color={count >= max ? colors.muted[300] : colors.green[400]} size={16} />
      </TouchableOpacity>
    </View>
  );
};

export default CustomCount;
