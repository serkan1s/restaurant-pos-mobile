import CustomText from '@/Components/_GlobalCompoents/Text/CustomText';
import colors from '@/Constants/Theme/colors';
import sizing from '@/Constants/Theme/sizing';
import { Fragment, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import CustomModal from '../../_GlobalCompoents/Modals/CustomModal';
import OrderListModal from './OrderListModal';

const OrderList = ({
  isWaiting = true,
  orders = [
    { id: '1', name: 'Tost', amount: 3 },
    { id: '2', name: 'Çay', amount: 4 },
    { id: '3', name: 'Kahve', amount: 5 },
  ],
  table,
}) => {
  const [modalVisible, setModalVisible] = useState(false);

  const color = isWaiting ? colors.red[500] : colors.green[500];
  const status = isWaiting ? 'Bekliyor...' : 'Teslim Edildi';
  return (
    <Fragment>
      <TouchableOpacity activeOpacity={0.8} onPress={() => setModalVisible(true)}>
        <View
          style={{
            borderColor: color,
            borderWidth: 1,
            borderRadius: sizing.borderRadius.md,
          }}
        >
          <View style={{ flexDirection: 'row' }}>
            <View
              style={{
                backgroundColor: color,
                paddingVertical: 8,
                paddingHorizontal: 12,
                borderTopLeftRadius: sizing.borderRadius.md,
                borderBottomRightRadius: sizing.borderRadius.md,
              }}
            >
              <CustomText text={table || status} color={colors.custom.white} fontSize={20} />
            </View>
            <View
              style={{
                flex: 1,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingHorizontal: 12,
              }}
            >
              <CustomText text="Toplam : 250 TL" />
              <CustomText text="(20 dk)" />
            </View>
          </View>
          <FlatList
            style={{
              marginTop: 8,
            }}
            data={orders}
            renderItem={({ item }) => (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                }}
              >
                <CustomText text={`${item.amount}x ${item.name}`} />
                <CustomText text={status} color={color} fontWeight="bold" />
              </View>
            )}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            ItemSeparatorComponent={() => (
              <View
                style={{
                  height: 1,
                  backgroundColor: colors.muted[300],
                }}
              />
            )}
          />
        </View>
      </TouchableOpacity>
      <CustomModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        title={isWaiting ? 'Bekleyen Siparişler' : 'Geçmiş Siparişler'}
      >
        <OrderListModal isWaiting={isWaiting} />
      </CustomModal>
    </Fragment>
  );
};

export default OrderList;
