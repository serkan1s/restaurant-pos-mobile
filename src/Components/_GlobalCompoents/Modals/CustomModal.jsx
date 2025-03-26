import CustomText from '@/Components/_GlobalCompoents/Text/CustomText';
import colors from '@/Constants/Theme/colors';
import sizing from '@/Constants/Theme/sizing';
import { Modal, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import CustomKeyboardScrollView from '../Containers/CustomKeyboardScrollView';
import CustomScrollView from '../Containers/CustomScrollView';
import CustomIcon from '../CustomIcon';

const CustomModal = ({ visible, onClose, title, children, isKeyboardScrollView, Footer }) => (
  <Modal transparent={true} visible={visible} onRequestClose={onClose}>
    <TouchableWithoutFeedback onPress={onClose}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.2)' }}>
        <TouchableWithoutFeedback>
          <View
            style={{
              width: '90%',
              maxHeight: '80%',
              minHeight: '80%',
              backgroundColor: 'white',
              borderRadius: sizing.borderRadius.md,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.25,
              shadowRadius: 4,
              elevation: 5,
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottomWidth: 1,
                borderBottomColor: colors.muted[300],
              }}
            >
              <CustomText text={title} fontSize={20} fontWeight="bold" px={12} pt={12} pb={12} />
              <TouchableOpacity activeOpacity={0.8} onPress={onClose} style={{ padding: 12 }}>
                <CustomIcon color={colors.red[500]} size={32} name="close" />
              </TouchableOpacity>
            </View>
            {isKeyboardScrollView ? (
              <CustomKeyboardScrollView>
                <TouchableOpacity activeOpacity={1}>{children}</TouchableOpacity>
              </CustomKeyboardScrollView>
            ) : (
              <CustomScrollView>
                <TouchableOpacity activeOpacity={1}>{children}</TouchableOpacity>
              </CustomScrollView>
            )}
            {Footer && (
              <View style={{ padding: 12, borderTopWidth: 1, borderTopColor: colors.muted[300] }}>
                <Footer />
              </View>
            )}
          </View>
        </TouchableWithoutFeedback>
      </View>
    </TouchableWithoutFeedback>
  </Modal>
);

export default CustomModal;
