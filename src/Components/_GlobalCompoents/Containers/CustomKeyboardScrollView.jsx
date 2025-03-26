import { KeyboardAvoidingScrollView } from 'react-native-keyboard-avoiding-scroll-view';

const CustomKeyboardScrollView = ({ flexZero, children, style }) => {
  return (
    <KeyboardAvoidingScrollView
      automaticallyAdjustKeyboardInsets={true}
      style={style}
      contentContainerStyle={[{ flexGrow: 1 }, flexZero && { flexGrow: 0 }]}
    >
      {children}
    </KeyboardAvoidingScrollView>
  );
};

export default CustomKeyboardScrollView;
