import colors from '@/Constants/Theme/colors';
import sizing from '@/Constants/Theme/sizing';
import { Fragment, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import CustomButton from '../_GlobalCompoents/CustomButton';
import CustomIcon from '../_GlobalCompoents/CustomIcon';
import CustomDropdown from '../_GlobalCompoents/Inputs/CustomDropdown';
import CustomInput from '../_GlobalCompoents/Inputs/CustomInput';
import CustomModal from '../_GlobalCompoents/Modals/CustomModal';
import CustomText from '../_GlobalCompoents/Text/CustomText';
import CustomTitle from '../_GlobalCompoents/Text/CustomTitle';
import CustomCountAdd from './Menu/CustomCountAdd';

const BasketButtonAndModal = () => {
  const [modalVisible, setModalVisible] = useState(false);
  // Parent component'tan gönderilecek veri
  const moods = [
    { title: 'Happy' },
    { title: 'Cool' },
    { title: 'Lol' },
    { title: 'Sad' },
    { title: 'Cry' },
    { title: 'Angry' },
    { title: 'Confused' },
    { title: 'Excited' },
    { title: 'Kiss' },
    { title: 'Devil' },
    { title: 'Dead' },
    { title: 'Wink' },
    { title: 'Sick' },
    { title: 'Frown' },
  ];

  return (
    <Fragment>
      <TouchableOpacity
        activeOpacity={0.8}
        style={{ width: 60, justifyContent: 'center', alignItems: 'center' }}
        onPress={() => {
          setModalVisible(true);
        }}
      >
        {true && (
          <View
            style={{
              position: 'absolute',
              zIndex: 1,
              top: 0,
              right: 5,
              backgroundColor: colors.red[200],
              width: 20,
              height: 20,
              borderRadius: sizing.borderRadius.full,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CustomText color={colors.custom.main_color} fontWeight={700} text={'2'} />
          </View>
        )}
        <CustomIcon color={'white'} size={32} name="basket" />
      </TouchableOpacity>
      <CustomModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        title={'Sipariş oluştur'}
        isKeyboardScrollView={true}
        Footer={() => <CustomButton text={'Siparişi Oluştur'} py={10} />}
      >
        <View
          style={{
            gap: 12,
            paddingHorizontal: 12,
            paddingVertical: 8,
          }}
        >
          <View>
            <CustomTitle pb={8} title={'Seçilen Masa'} />
            <CustomDropdown data={moods} label="Ülke Seçin" />
          </View>
          <View>
            <CustomTitle pb={8} title={'Seçilen Ürünler'} />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                paddingHorizontal: 16,
                paddingVertical: 16,
                height: 70,
                borderTopWidth: 0,
                borderBottomWidth: 1,
                borderColor: '#ddd',
                gap: 8,
              }}
            >
              <View style={{ flex: 1 }}>
                <CustomText text="Kahve" fontSize={16} fontWeight="bold" color="#333" pb={4} />
                <CustomText
                  text={
                    'Gelişmiş ses teknolojisiyle donatılmış, uzun pil ömrü ve konforlu tasarımıyla müzik dinlemeyi bir üst seviyeye taşıyan kulaklık. Hem spor yaparken hem de günlük kullanımda rahatlıkla kullanabilirsiniz.'
                  }
                  fontSize={14}
                  color="#777"
                  numberOfLines={2}
                  pb={8}
                />
              </View>
              <View
                style={{
                  gap: 4,
                  justifyContent: 'center',
                  alignItems: 'flex-end',
                }}
              >
                <CustomText text={`${30} TL`} fontSize={16} fontWeight="bold" color="#e91e63" />
                <CustomCountAdd />
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                paddingHorizontal: 16,
                paddingVertical: 16,
                height: 70,
                borderTopWidth: 0,
                borderColor: '#ddd',
                gap: 8,
              }}
            >
              <View style={{ flex: 1 }}>
                <CustomText text="Su" fontSize={16} fontWeight="bold" color="#333" pb={4} />
                <CustomText
                  text={
                    'Gelişmiş ses teknolojisiyle donatılmış, uzun pil ömrü ve konforlu tasarımıyla müzik dinlemeyi bir üst seviyeye taşıyan kulaklık. Hem spor yaparken hem de günlük kullanımda rahatlıkla kullanabilirsiniz.'
                  }
                  fontSize={14}
                  color="#777"
                  numberOfLines={2}
                  pb={8}
                />
              </View>
              <View
                style={{
                  gap: 4,
                  justifyContent: 'center',
                  alignItems: 'flex-end',
                }}
              >
                <CustomText text={`${30} TL`} fontSize={16} fontWeight="bold" color="#e91e63" />
                <CustomCountAdd />
              </View>
            </View>
          </View>
          <CustomInput title={'Sipariş Mesajı'} isMultiLine={true} />
        </View>
      </CustomModal>
    </Fragment>
  );
};

export default BasketButtonAndModal;
