import CustomContainer from '@/Components/_GlobalCompoents/Containers/CustomContainer';
import CustomScrollView from '@/Components/_GlobalCompoents/Containers/CustomScrollView';
import CustomHeader from '@/Components/_GlobalCompoents/CustomHeader';
import HorizontalChipFilter from '@/Components/_GlobalCompoents/HorizontalChipFilter';
import TableList from '@/Components/_PageComponents/Table/TableList';
import { Fragment, useEffect, useState } from 'react';
import { Alert } from 'react-native';

const Tables = () => {
  const [chipFilter, setChipFilter] = useState(0);
  const filtersArray = ['Tümü', 'Dolu', 'Boş'];
  const tables = [
    { id: '1', name: 'MASA 1', urunSayisi: 5, tutar: 250, dolu: true },
    { id: '2', name: 'MASA 2', urunSayisi: 0, tutar: 0, dolu: false },
    { id: '3', name: 'MASA 3', urunSayisi: 3, tutar: 150, dolu: true },
    { id: '4', name: 'MASA 4', urunSayisi: 3, tutar: 150, dolu: true },
  ];
  const [filteredTables, setFilteredTables] = useState(tables);

  const filterTables = (filter) => {
    if (filter === 0) {
      return tables;
    } else if (filter === 1) {
      return tables.filter((table) => table.dolu);
    } else if (filter === 2) {
      return tables.filter((table) => !table.dolu);
    }
  };

  useEffect(() => {
    setFilteredTables(filterTables(chipFilter));
  }, [chipFilter]);

  useEffect(() => {
    fetch('http://ec2-16-171-11-11.eu-north-1.compute.amazonaws.com:3000/users/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: 'serkanbakirci',
        password: '123456',
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log('JWT Token:', data);
        console.log('JWT Token:', data.token);
        Alert.alert('uyarı', data.message);
      })
      .catch((error) => {
        console.error('Hata:', error);
      });
  }, []);

  return (
    <Fragment>
      <CustomHeader title={'Çiçek Aperatif'} back={false} />
      <CustomScrollView>
        <CustomContainer pb={true} pt={false} px={false}>
          <HorizontalChipFilter
            filtersArray={filtersArray}
            setChipFilter={setChipFilter}
            chipFilter={chipFilter}
            pt={true}
            px={true}
            pb={true}
            scrollEnabled={false}
            center={true}
          />
          <TableList tables={filteredTables} />
        </CustomContainer>
      </CustomScrollView>
    </Fragment>
  );
};

export default Tables;
