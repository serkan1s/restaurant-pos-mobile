import CustomHeader from '@/Components/_GlobalCompoents/CustomHeader';
import React from 'react';
import { Text, View } from 'react-native';

const TableTransferScreen = () => {
  return (
    <View style={{ flex: 1 }}>
      <CustomHeader title="Masa Aktarımı" />
      <View style={{ padding: 16 }}>
        <Text>Masa Aktarımı Screen</Text>
      </View>
    </View>
  );
};

export default TableTransferScreen;
