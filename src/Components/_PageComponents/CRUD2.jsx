import colors from '@/Constants/Theme/colors';
import sizing from '@/Constants/Theme/sizing';
import { Fragment, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import CustomContainer from '../_GlobalCompoents/Containers/CustomContainer';
import CustomKeyboardScrollView from '../_GlobalCompoents/Containers/CustomKeyboardScrollView';
import CustomAccordion from '../_GlobalCompoents/CustomAccordion';
import CustomButton from '../_GlobalCompoents/CustomButton';
import CustomHeader from '../_GlobalCompoents/CustomHeader';
import CustomIcon from '../_GlobalCompoents/CustomIcon';
import CustomInput from '../_GlobalCompoents/Inputs/CustomInput';
import CustomText from '../_GlobalCompoents/Text/CustomText';
import CustomTitle from '../_GlobalCompoents/Text/CustomTitle';

// İç içe ürün ekleyebileceğin iç CRUD2
const ProductCRUD2 = ({ products, setProducts }) => {
  const addProduct = () => {
    setProducts([...products, { product_name: '', price: '', decs: '' }]);
  };

  const handleProductChange = (text, index, key) => {
    const newProducts = [...products];
    newProducts[index][key] = text;
    setProducts(newProducts);
  };

  const deleteProduct = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  return (
    <View style={{ padding: 16, gap: 8 }}>
      {products.map((product, index) => (
        <View
          style={{
            borderRadius: sizing.borderRadius.md,
            borderWidth: 1,
            borderColor: colors.muted[400],
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <View
              style={{
                backgroundColor: '#333',
                paddingVertical: 8,
                paddingHorizontal: 12,
                borderTopLeftRadius: sizing.borderRadius.md,
                borderBottomRightRadius: sizing.borderRadius.md,
              }}
            >
              <CustomText text={'Ürün'} color={colors.custom.white} fontSize={20} />
            </View>

            <CustomButton text={'Sil'} mx={8} onPress={() => deleteProduct(index)} />
          </View>
          <View
            style={{
              paddingHorizontal: 8,
              paddingVertical: 8,
              gap: 8,
            }}
          >
            <View key={index} style={{ marginBottom: 8 }}>
              <CustomInput
                title="Ürün Adı"
                value={product.product_name}
                onChangeText={(text) => handleProductChange(text, index, 'product_name')}
              />
              <CustomInput
                title="Ürün İçerik"
                value={product.decs}
                onChangeText={(text) => handleProductChange(text, index, 'decs')}
              />
              <CustomInput
                title="Fiyat"
                value={product.price}
                onChangeText={(text) => handleProductChange(text, index, 'price')}
                keyboardType="numeric"
              />
            </View>
          </View>
        </View>
      ))}
      <CustomButton text="Yeni Ürün Ekle" onPress={addProduct} />
    </View>
  );
};

const CRUD2 = ({ data, template, headerTitle, itemTitle, color, saveFunction = () => {} }) => {
  const [items, setItems] = useState(data);
  const [expended, setExpended] = useState(0);

  const addItem = () => {
    setItems([...items, { ...template, products: [] }]); // Kategoriye boş ürün listesi ekle
  };

  const handleChangeText = (text, index, key) => {
    const newItems = [...items];
    newItems[index][key] = text;
    setItems(newItems);
  };

  const handleDeleteItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateProducts = (index, newProducts) => {
    const newItems = [...items];
    newItems[index].products = newProducts;
    setItems(newItems);
  };

  return (
    <Fragment>
      <CustomHeader
        title={headerTitle}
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
        <CustomContainer gap={12} pt={12} pb={12}>
          {items.map((item, index) => (
            <View>
              <TouchableOpacity activeOpacity={0.8} onPress={() => setExpended(expended === index ? null : index)}>
                <View
                  style={{
                    height: 46,
                    backgroundColor: colors.custom.white,
                    borderRadius: sizing.borderRadius.sm,
                    borderBottomLeftRadius: expended === index ? 0 : sizing.borderRadius.sm,
                    borderBottomRightRadius: expended === index ? 0 : sizing.borderRadius.sm,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingHorizontal: 12,
                    borderWidth: 1,
                    borderColor: colors.muted[400],
                  }}
                >
                  <CustomTitle title={item.category_name} />
                  <CustomIcon name={expended === index ? 'arrow-drop-up' : 'arrow-drop-down'} type={2} size={32} />
                </View>
              </TouchableOpacity>
              <CustomAccordion expanded={expended === index} reCalcHeight={item}>
                <View
                  key={index}
                  style={{
                    borderBottomLeftRadius: sizing.borderRadius.md,
                    borderBottomRightRadius: sizing.borderRadius.md,
                    borderTopWidth: 0,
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
                    <CustomInput
                      title="Kategori Adı"
                      value={item.category_name}
                      onChangeText={(text) => handleChangeText(text, index, 'category_name')}
                    />

                    <ProductCRUD2
                      products={item.products}
                      setProducts={(newProducts) => updateProducts(index, newProducts)}
                    />
                  </View>
                </View>
              </CustomAccordion>
            </View>
          ))}
          <CustomButton text={`Yeni ${itemTitle} Ekle`} py={12} onPress={addItem} mt={8} mb={8} />
        </CustomContainer>
      </CustomKeyboardScrollView>
    </Fragment>
  );
};

export default CRUD2;
