import colors from '@/Constants/Theme/colors';
import sizing from '@/Constants/Theme/sizing';
import { Fragment, useState } from 'react';
import { View } from 'react-native';
import CustomContainer from '../_GlobalCompoents/Containers/CustomContainer';
import CustomKeyboardScrollView from '../_GlobalCompoents/Containers/CustomKeyboardScrollView';
import CustomButton from '../_GlobalCompoents/CustomButton';
import CustomHeader from '../_GlobalCompoents/CustomHeader';
import CustomInput from '../_GlobalCompoents/Inputs/CustomInput';
import CustomText from '../_GlobalCompoents/Text/CustomText';

const CRUD = ({ data, template, headerTitle, itemTitle, color, saveFunction = () => {} }) => {
  const [items, setItems] = useState(data);

  const addItem = () => {
    setItems([...items, { ...template }]);
  };

  const handleChangeText = (text, index, key) => {
    const newItems = [...items];
    newItems[index][key] = text;
    setItems(newItems);
  };

  const handleDeleteItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  return (
    <Fragment>
      <CustomHeader
        title={headerTitle}
        basketButton={false}
        rightButton={{
          onPress: () => {
            saveFunction(items);
          },
          iconName: 'check',
          iconType: 1,
          iconSize: 32,
        }}
      />
      <CustomKeyboardScrollView>
        <CustomContainer gap={16} pt={12} pb={12}>
          {items.map((item, index) => (
            <View
              key={index}
              style={{
                borderRadius: sizing.borderRadius.md,
                borderWidth: 1,
                borderColor: colors.muted[400],
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                <View
                  style={{
                    backgroundColor: color,
                    paddingVertical: 8,
                    paddingHorizontal: 12,
                    borderTopLeftRadius: sizing.borderRadius.md,
                    borderBottomRightRadius: sizing.borderRadius.md,
                  }}
                >
                  <CustomText text={itemTitle} color={colors.custom.white} fontSize={20} />
                </View>

                <CustomButton text={'Sil'} mx={8} onPress={() => handleDeleteItem(index)} />
              </View>
              <View
                style={{
                  paddingHorizontal: 8,
                  paddingVertical: 8,
                  gap: 8,
                }}
              >
                {Object.keys(template).map((key) => (
                  <CustomInput
                    pb={4}
                    key={key}
                    title={template[key]}
                    value={item[key]}
                    onChangeText={(text) => handleChangeText(text, index, key)}
                  />
                ))}
              </View>
            </View>
          ))}
          <CustomButton text={`Yeni ${itemTitle} Ekle`} py={12} onPress={addItem} mt={8} mb={8} />
        </CustomContainer>
      </CustomKeyboardScrollView>
    </Fragment>
  );
};

export default CRUD;
