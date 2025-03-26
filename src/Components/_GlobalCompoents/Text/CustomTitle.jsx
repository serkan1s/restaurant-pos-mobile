import { Text } from 'react-native';

const CustomTitle = ({ title, color = 'black', fontSize = 16, fontWeight = 700, px = 0, pb = 0, pt = 0 }) => {
  const x = 1;
  return (
    <Text
      style={{
        fontSize: fontSize * x,
        color: color,
        fontWeight: fontWeight,
        paddingHorizontal: px,
        paddingBottom: pb,
        paddingTop: pt,
      }}
    >
      {title}
    </Text>
  );
};

export default CustomTitle;
