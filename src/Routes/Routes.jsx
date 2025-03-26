import MenuSettingsScreen from '@/Screens/SettingsScreen/MenuSettingsScreen';
import StaffSettingsScreen from '@/Screens/SettingsScreen/StaffSettingsScreen';
import TableSettingsScreen from '@/Screens/SettingsScreen/TableSettingsScreen';
import TableTransferScreen from '@/Screens/SettingsScreen/TableTransferScreen';
import TableDetailScreen from '@/Screens/TablesScreen/TableDetailScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabRoutes from './TabRoutes';
const Stack = createNativeStackNavigator();

const Routes = () => {
  return (
    <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={TabRoutes} />
      <Stack.Screen name="TableDetail" component={TableDetailScreen} />
      <Stack.Screen name="TableTransfer" component={TableTransferScreen} />
      <Stack.Screen name="TableSettings" component={TableSettingsScreen} />
      <Stack.Screen name="MenuSettings" component={MenuSettingsScreen} />
      <Stack.Screen name="StaffSettings" component={StaffSettingsScreen} />
    </Stack.Navigator>
  );
};

export default Routes;
