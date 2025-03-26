import colors from '@/Constants/Theme/colors';
import { View } from 'react-native';

const CustomLineborder = ({ weight = 400 }) => {
  return (
    <View
      style={{
        borderBottomWidth: 1,
        borderColor: colors.muted[weight],
      }}
    />
  );
};

export default CustomLineborder;
