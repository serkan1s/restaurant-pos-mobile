import CustomIcon from '@/Components/_GlobalCompoents/CustomIcon';
import CustomText from '@/Components/_GlobalCompoents/Text/CustomText';
import colors from '@/Constants/Theme/colors';
import MenuScreen from '@/Screens/MenuScreen/MenuScreen';
import OrdersScreen from '@/Screens/OrdersScreen/OrdersScreen';
import SettingsScreen from '@/Screens/SettingsScreen/SettingsScreen';
import TablesScreen from '@/Screens/TablesScreen/TablesScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

const TabRoutes = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size, focused }) => {
          let iconName;

          if (route.name === 'Masalar') {
            iconName = 'table-furniture';
          } else if (route.name === 'Siparişler') {
            iconName = 'clipboard-list';
          } else if (route.name === 'Menü') {
            iconName = 'food';
          } else if (route.name === 'Ayarlar') {
            iconName = 'cog';
          }
          console.log(iconName);
          return (
            <CustomIcon
              name={iconName}
              size={size + 4}
              color={focused ? colors.custom.transparentLight() : colors.custom.transparentLight(0.6)}
            />
          );
        },

        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: colors.custom.main_color,
          minHeight: 60, // Set a minimum height for the tab bar
          paddingTop: 4,
        },

        tabBarLabel: ({ focused }) => (
          <CustomText
            text={route.name}
            color={focused ? colors.custom.transparentLight() : colors.custom.transparentLight(0.6)}
          />
        ),
        headerShown: false,
      })}
    >
      <Tab.Screen name="Masalar" component={TablesScreen} />
      <Tab.Screen name="Siparişler" component={OrdersScreen} />
      <Tab.Screen name="Menü" component={MenuScreen} />
      <Tab.Screen name="Ayarlar" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

export default TabRoutes;
