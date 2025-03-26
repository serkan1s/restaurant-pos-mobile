import MCIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MIcons from 'react-native-vector-icons/MaterialIcons';

const CustomIcon = ({ size = 24, type = 1, name, color, ...rest }) => {
  if (type === 1) {
    return <MCIcons name={name} size={size} color={color} {...rest} />;
  }
  if (type === 2) {
    return <MIcons name={name} size={size} color={color} {...rest} />;
  }
};

export default CustomIcon;
