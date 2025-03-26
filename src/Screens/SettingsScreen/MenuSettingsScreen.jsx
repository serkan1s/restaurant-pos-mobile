import CRUD2 from '@/Components/_PageComponents/CRUD2';

const MenuSettingsScreen = () => {
  return (
    <CRUD2
      data={[
        {
          category_name: 'İçecekler',
          products: [
            { product_name: 'Kola', price: '25' },
            { product_name: 'Ayran', price: '15' },
          ],
        },
        {
          category_name: 'Tatlılar',
          products: [{ product_name: 'Baklava', price: '50' }],
        },
      ]}
      template={{
        category_name: 'Kategori Adı',
        products: [],
      }}
      headerTitle={'Menü Ayarları'}
      itemTitle="Kategori"
      color="#000"
      saveFunction={(items) => {
        console.log(items);
      }}
    />
  );
};

export default MenuSettingsScreen;
