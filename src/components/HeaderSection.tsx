import React from 'react';
import { View, StyleSheet } from 'react-native';
import { DatePickerField, InputField } from '../../common/components'; // Fixed import path

interface HeaderSectionProps {
  values: any;
  setFieldValue: (field: string, value: any) => void;
}

const HeaderSection = ({ values, setFieldValue }: HeaderSectionProps) => {
  return (
    <View style={styles.container}>
      <DatePickerField
        label="House Rent Date"
        value={values.houseRentDate}
        onDateChange={(date) => setFieldValue('houseRentDate', date)}
      />
      <InputField
        label="Rent Amount"
        keyboardType="numeric"
        value={values.rentAmount}
        onChangeText={(value) => setFieldValue('rentAmount', value)}
        placeholder="Enter rent amount"
      />
      <InputField
        label="Service Charge"
        keyboardType="numeric"
        value={values.serviceCharge}
        onChangeText={(value) => setFieldValue('serviceCharge', value)}
        placeholder="Enter service charge"
      />
      <DatePickerField
        label="Service Charge Date"
        value={values.serviceChargeDate}
        onDateChange={(date) => setFieldValue('serviceChargeDate', date)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f5f5',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
});

export default HeaderSection;
