import CustomButton from '@/Components/_GlobalCompoents/CustomButton';
import CustomText from '@/Components/_GlobalCompoents/Text/CustomText';
import colors from '@/Constants/Theme/colors';
import { Fragment, useState } from 'react';
import { FlatList, View } from 'react-native';
import CustomCount from '../Menu/CustomCount';

const OrderListModal = ({
  isWaiting = true,
  orders = [
    { id: '1', name: 'Tost', amount: 3 },
    { id: '2', name: 'Çay', amount: 4 },
    { id: '3', name: 'Kahve', amount: 5 },
  ],
}) => {
  const color = isWaiting ? colors.red[500] : colors.green[500];
  const status = isWaiting ? 'Bekliyor...' : 'Teslim Edildi';

  return (
    <Fragment>
      <FlatList
        style={{
          marginTop: 8,
          marginBottom: isWaiting ? 8 : 0,
        }}
        data={orders}
        renderItem={({ item }) => <OrderItem item={item} status={status} color={color} isWaiting={isWaiting} />}
        keyExtractor={(item) => item.id}
        scrollEnabled={true}
        ItemSeparatorComponent={() => (
          <View
            style={{
              height: 1,
              backgroundColor: colors.muted[300],
            }}
          />
        )}
      />
      {!isWaiting && (
        <View
          style={{
            borderColor: colors.muted[300],
            borderTopWidth: 1,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 16,
            paddingVertical: 16,
            marginTop: 8,
          }}
        >
          <CustomText text="Toplam :" fontWeight={700} />
          <CustomText text="250 TL" fontWeight={700} fontSize={18} />
        </View>
      )}
    </Fragment>
  );
};

const OrderItem = ({ item, status, color, isWaiting }) => {
  const [count, setCount] = useState(1);
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingHorizontal: 16,
        paddingVertical: 6,
      }}
    >
      <View>
        <CustomText text={`${item.amount}x ${item.name}`} />
        {isWaiting && (
          <View style={{ marginTop: 4, marginBottom: 2 }}>
            <CustomCount count={count} setCount={setCount} max={item.amount} />
          </View>
        )}
      </View>
      {isWaiting ? (
        <View>
          <CustomButton text={'Teslim Et'} />
        </View>
      ) : (
        <CustomText text={status} color={color} fontWeight="bold" />
      )}
    </View>
  );
};

export default OrderListModal;
