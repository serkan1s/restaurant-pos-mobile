import CustomContainer from '@/Components/_GlobalCompoents/Containers/CustomContainer';
import CustomSafeAreaView from '@/Components/_GlobalCompoents/Containers/CustomSafeAreaView';
import CustomScrollView from '@/Components/_GlobalCompoents/Containers/CustomScrollView';
import CustomHeader from '@/Components/_GlobalCompoents/CustomHeader';
import HorizontalChipFilter from '@/Components/_GlobalCompoents/HorizontalChipFilter';
import MenuList from '@/Components/_PageComponents/Menu/MenuList';
import OrderList from '@/Components/_PageComponents/Order/OrderList';
import TableClear from '@/Components/_PageComponents/Table/TableClear';
import { Fragment, useState } from 'react';
import { View } from 'react-native';

const TableDetailScreen = ({ route }) => {
  const [chipFilter, setChipFilter] = useState(0);
  const filtersArray = ['Siparişler', 'Ürün Ekle', 'Ödeme Al'];

  return (
    <Fragment>
      <CustomHeader title={route.params.table.name} />
      <CustomSafeAreaView />
      <HorizontalChipFilter
        filtersArray={filtersArray}
        setChipFilter={setChipFilter}
        chipFilter={chipFilter}
        pt={true}
        px={true}
        pb={true}
        chipPx={16}
        scrollEnabled={false}
        center={true}
      />
      {chipFilter === 0 && (
        <CustomScrollView>
          <CustomContainer pb={true} pt={false} px={true}>
            <View style={{ gap: 16 }}>
              <OrderList />
              <OrderList isWaiting={false} />
            </View>
          </CustomContainer>
        </CustomScrollView>
      )}
      {chipFilter === 1 && <MenuList isReverse={true} />}
      {chipFilter === 2 && (
        <CustomContainer pb={true} pt={false} px={true}>
          <TableClear />
        </CustomContainer>
      )}
    </Fragment>
  );
};

export default TableDetailScreen;
