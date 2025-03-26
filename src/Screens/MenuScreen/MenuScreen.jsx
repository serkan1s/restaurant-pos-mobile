import CustomHeader from '@/Components/_GlobalCompoents/CustomHeader';
import MenuList from '@/Components/_PageComponents/Menu/MenuList';
import { Fragment } from 'react';

const MenuScreen = () => (
  <Fragment>
    <CustomHeader title={'Çiçek Aperatif'} back={false} />
    <MenuList />
  </Fragment>
);
export default MenuScreen;
