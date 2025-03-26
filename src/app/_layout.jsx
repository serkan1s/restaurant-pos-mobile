import { DeviceProvider } from "../Contexts/DeviceContext/DeviceContext";
import { NavigationProvider } from "../Contexts/NavigationContext/NavigationContext";
import Routes from "../Routes/Routes";

const App = () => {
  return (
    <NavigationProvider>
      <DeviceProvider>
        <Routes />
      </DeviceProvider>
    </NavigationProvider>
  );
};

export default App;
