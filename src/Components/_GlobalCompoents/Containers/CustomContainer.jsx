import sizing from '@/Constants/Theme/sizing';
import { View } from 'react-native';

const CustomContainer = ({ flexZero, px = true, pt, pb, gap, children }) => {
  return (
    <View
      style={[
        { flex: 1 },
        flexZero && { flex: 0 },
        px && {
          paddingHorizontal: sizing.spacing.sm,
        },
        pt && {
          paddingTop: sizing.spacing.sm,
        },
        pb && {
          paddingBottom: sizing.spacing.sm,
        },
        gap && {
          gap: gap,
        },
      ]}
    >
      {children}
    </View>
  );
};

export default CustomContainer;
