import CRUD from '@/Components/_PageComponents/CRUD';

const TableSettingsScreen = () => {
  return (
    <CRUD
      data={[
        { name: 'Masa 1', asd: 'asd' },
        { name: 'Masa 2', asd: 'asd' },
        { name: 'Masa 3', asd: 'asd' },
      ]}
      template={{
        name: 'Masa Adı',
        asd: 'Numara',
      }}
      headerTitle={'Masa Ayarı'}
      itemTitle="Masa"
      color="#000"
      saveFunction={(items) => {
        console.log(items);
      }}
    />
  );
};

export default TableSettingsScreen;
