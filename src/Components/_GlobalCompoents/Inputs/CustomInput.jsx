import { TextInput, View } from 'react-native';
import CustomTitle from '../Text/CustomTitle';

const CustomInput = ({ title, value, onChangeText, isMultiLine, pb = 8 }) => {
  return (
    <View>
      {title && <CustomTitle title={title} pb={pb} />}

      <TextInput
        style={{
          minHeight: isMultiLine ? 100 : 44,
          borderColor: '#ccc',
          borderWidth: 1,
          borderRadius: 5,
          paddingHorizontal: 10,
          fontSize: 14,
        }}
        value={value}
        onChangeText={onChangeText}
        placeholder={title}
        numberOfLines={isMultiLine ? 3 : undefined}
        multiline={isMultiLine ? true : false}
        placeholderTextColor="#a9a9a9"
      />
    </View>
  );
};

export default CustomInput;
