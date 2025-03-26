import CustomScrollView from '@/Components/_GlobalCompoents/Containers/CustomScrollView';
import CustomButton from '@/Components/_GlobalCompoents/CustomButton';
import CustomHeader from '@/Components/_GlobalCompoents/CustomHeader';
import CustomIcon from '@/Components/_GlobalCompoents/CustomIcon';
import CustomLineborder from '@/Components/_GlobalCompoents/CustomLineborder';
import CustomText from '@/Components/_GlobalCompoents/Text/CustomText';
import CustomTitle from '@/Components/_GlobalCompoents/Text/CustomTitle';
import colors from '@/Constants/Theme/colors';
import sizing from '@/Constants/Theme/sizing';
import { useNavigation } from '@react-navigation/native';
import { Fragment } from 'react';
import { TouchableOpacity, View } from 'react-native';

const currentUser = 'Serkan Bakırcı';
const users = ['User1', 'User2', 'User3'];
const settings = [
  { name: 'Masa Aktarımı', icon: 'transfer', url: 'TableTransfer', iconType: 1 },
  { name: 'Masa Ayarı', icon: 'table-restaurant', url: 'TableSettings', iconType: 2 },
  { name: 'Menü Ayarı', icon: 'restaurant-menu', url: 'MenuSettings', iconType: 2 },
  { name: 'Personel Ayarı', icon: 'people', url: 'StaffSettings', iconType: 2 },
]; // Example settings list

const AyarlarScreen = () => {
  const navigation = useNavigation();

  const handleLogout = () => {
    // Implement logout functionality here
    alert('Logged out');
  };

  return (
    <Fragment>
      <CustomHeader title={'Ayarlar'} back={false} />
      <CustomScrollView>
        <View style={{ gap: 32 }}>
          <View>
            <View
              style={{
                paddingHorizontal: 16,
                paddingVertical: 12,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <View style={{ gap: 12, flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <CustomIcon name={'account-circle'} size={32} />
                <CustomText text={currentUser} fontSize={18} fontWeight={'bold'} />
              </View>
              <View>
                <CustomText text={'Sen'} />
              </View>
            </View>
            <CustomLineborder weight={300} />
          </View>
          <View>
            <CustomTitle title={'Personeller'} px={8} pb={8} />
            {users.map((user, index) => (
              <Fragment key={index}>
                {index === 0 && <CustomLineborder weight={300} />}
                <View
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <View style={{ gap: 12, flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                    <CustomIcon name={'account'} size={26} />
                    <CustomText text={user} fontSize={18} fontWeight={'bold'} />
                  </View>
                  <View>
                    <CustomIcon name={'notifications'} type={2} color={colors.yellow[500]} />
                  </View>
                </View>
                <CustomLineborder weight={300} />
              </Fragment>
            ))}
          </View>
          <View>
            <CustomTitle title={'Ayarlar'} px={8} pb={8} />
            {settings.map((setting, index) => (
              <TouchableOpacity key={index} activeOpacity={0.6} onPress={() => navigation.navigate(setting.url)}>
                {index === 0 && <CustomLineborder weight={300} />}
                <View
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <View style={{ gap: 12, flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                    <CustomIcon name={setting.icon} type={setting.iconType} size={26} />
                    <CustomText text={setting.name} fontSize={18} fontWeight={'bold'} />
                  </View>
                  <View>
                    <CustomIcon name={'arrow-forward-ios'} type={2} color={colors.custom.black} />
                  </View>
                </View>
                <CustomLineborder weight={300} />
              </TouchableOpacity>
            ))}
          </View>
          <CustomButton onPress={() => {}} text={'Çıkış Yap'} mx={sizing.spacing.md} mb={sizing.spacing.lg} />
        </View>
      </CustomScrollView>
    </Fragment>
  );
};

export default AyarlarScreen;
