import CRUD from '@/Components/_PageComponents/CRUD';

const StaffSettingsScreen = () => {
  return (
    <CRUD
      data={[
        { user_name: 'serkanls', password: '123456' },
        { user_name: 'serkanls', password: '123456' },
        { user_name: 'serkanls', password: '123456' },
      ]}
      template={{
        user_name: 'Kullanıcı Adı',
        password: 'Parola',
      }}
      headerTitle={'Personel Ayarı'}
      itemTitle="Personel"
      color="#000"
      saveFunction={(items) => {
        console.log(items);
      }}
    />
  );
};

export default StaffSettingsScreen;
