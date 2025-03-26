import { ScrollView } from 'react-native';

const CustomScrollView = ({ flexZero, children, style }) => {
  return (
    <ScrollView
      style={style}
      contentContainerStyle={[{ flexGrow: 1 }, flexZero && { flexGrow: 0 }]}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
};

export default CustomScrollView;
