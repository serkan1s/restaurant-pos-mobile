import colors from '@/Constants/Theme/colors';
import sizing from '@/Constants/Theme/sizing';
import { TouchableOpacity } from 'react-native';
import CustomIcon from './CustomIcon';
import CustomText from './Text/CustomText';

const CustomButton = ({ onPress, text, icon, style, py = 8, px = 16, mx, mt, mb }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={{
        backgroundColor: colors.custom.main_color,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: py,
        paddingHorizontal: px,
        marginHorizontal: mx,
        marginTop: mt,
        marginBottom: mb,
        borderRadius: sizing.borderRadius.md,
        ...style,
      }}
    >
      {icon && (
        <CustomIcon
          name={icon.name}
          color={icon?.color || colors.custom.white}
          size={icon?.size || 24}
          type={icon?.type || 1}
        />
      )}
      {text && <CustomText color={colors.custom.white} fontSize={16} fontWeight={700} text={text} />}
    </TouchableOpacity>
  );
};

export default CustomButton;
