import CustomContainer from '@/Components/_GlobalCompoents/Containers/CustomContainer';
import CustomScrollView from '@/Components/_GlobalCompoents/Containers/CustomScrollView';
import CustomHeader from '@/Components/_GlobalCompoents/CustomHeader';
import OrderList from '@/Components/_PageComponents/Order/OrderList';
import { Fragment } from 'react';
import { View } from 'react-native';

const SiparislerScreen = () => (
  <Fragment>
    <CustomHeader title={'Siparişler'} back={false} />
    <CustomScrollView>
      <CustomContainer pb={true} pt={false} px={true}>
        <View style={{ gap: 16, marginVertical: 16 }}>
          <OrderList isWaiting={true} table={'Masa 1'} />
          <OrderList isWaiting={true} table={'Masa 2'} />
          <OrderList isWaiting={true} table={'Masa 3'} />
          <OrderList isWaiting={true} table={'Masa 4'} />
          <OrderList isWaiting={true} table={'Masa 5'} />
        </View>
      </CustomContainer>
    </CustomScrollView>
  </Fragment>
);
export default SiparislerScreen;
