import CustomIcon from '@/Components/_GlobalCompoents/CustomIcon'; // Update the import statement
import colors from '@/Constants/Theme/colors';
import { go_back } from '@/Contexts/NavigationContext/NavigationContext';
import { Fragment } from 'react';
import { TouchableOpacity, View } from 'react-native';
import BasketButtonAndModal from '../_PageComponents/BasketButtonAndModal';
import CustomSafeAreaView from './Containers/CustomSafeAreaView';
import CustomText from './Text/CustomText';

const CustomHeader = ({ back = true, title, basketButton, rightButton }) => {
  return (
    <Fragment>
      <View
        style={{
          backgroundColor: colors.custom.main_color,
        }}
      >
        <CustomSafeAreaView />
        <View
          style={{
            backgroundColor: colors.custom.main_color,
            minHeight: 50,
          }}
        >
          <View
            style={{
              flex: 1,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                minWidth: 60,
                minHeight: 50,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {back && (
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={{ width: 60, justifyContent: 'center', alignItems: 'center' }}
                  onPress={go_back}
                >
                  <CustomIcon color={'white'} size={40} name="chevron-left" />
                </TouchableOpacity>
              )}
            </View>
            <View
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CustomText
                color={colors.custom.white}
                fontSize={18}
                fontWeight={700}
                text={title}
                numberOfLines={1}
                ellipsizeMode="tail"
              />
            </View>
            <View
              style={{
                flexDirection: 'row',
                minWidth: 60,
                minHeight: 50,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {basketButton && <BasketButtonAndModal />}
              {rightButton && (
                <TouchableOpacity
                  activeOpacity={0.6}
                  style={{
                    width: 60,
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '100%',
                  }}
                  onPress={rightButton.onPress}
                >
                  <CustomIcon
                    color={rightButton?.iconColor || 'white'}
                    size={rightButton?.iconSize || 24}
                    name={rightButton?.iconName || 'check'}
                    type={rightButton?.iconType || 1}
                  />
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </View>
    </Fragment>
  );
};

export default CustomHeader;
