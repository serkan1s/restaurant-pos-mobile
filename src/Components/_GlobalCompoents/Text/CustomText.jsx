import { Text } from 'react-native';

const CustomText = ({
  text,
  color = 'black',
  fontSize = 14,
  fontWeight = 500,
  px = 0,
  pb = 0,
  pt = 0,
  style,
  ...props
}) => {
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
        ...style,
      }}
      {...props}
    >
      {text}
    </Text>
  );
};

export default CustomText;
