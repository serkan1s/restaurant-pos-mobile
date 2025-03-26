import CustomButton from '@/Components/_GlobalCompoents/CustomButton';
import CustomText from '@/Components/_GlobalCompoents/Text/CustomText';
import colors from '@/Constants/Theme/colors';
import sizing from '@/Constants/Theme/sizing';
import { Fragment, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import CustomIcon from '../../_GlobalCompoents/CustomIcon';

const CustomCountAdd = ({}) => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <Fragment>
      {count > 0 ? (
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
          >
            {count <= 1 ? (
              <CustomIcon name={'trash-can'} color={colors.red[400]} size={16} />
            ) : (
              <CustomIcon name={'minus-thick'} color={colors.red[400]} size={16} />
            )}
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
          >
            <CustomIcon name={'plus-thick'} color={colors.green[400]} size={16} />
          </TouchableOpacity>
        </View>
      ) : (
        <CustomButton text={'Ekle'} onPress={increment} />
      )}
    </Fragment>
  );
};

export default CustomCountAdd;
