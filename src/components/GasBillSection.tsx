import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DatePickerField, InputField, SelectField } from '../../common/components'; // Fixed import path

interface GasBillSectionProps {
  values: any;
  setFieldValue: (field: string, value: any) => void;
  gasCompanies: string[];
  onAddGasCompany: (company: string) => void;
}

const GasBillSection = ({ values, setFieldValue, gasCompanies, onAddGasCompany }: GasBillSectionProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionHeader}>Gas Bill</Text>
      <InputField
        label="Gas Bill Amount"
        keyboardType="numeric"
        value={values.gasBillAmount}
        onChangeText={(value) => setFieldValue('gasBillAmount', value)}
        placeholder="Gas Bill Amount"
      />
      <SelectField
        label="Gas Bill Company Name"
        value={values.gasBillCompany}
        options={gasCompanies}
        onSelect={(value) => setFieldValue('gasBillCompany', value)}
        onAddOption={onAddGasCompany}
        placeholder="Select Company"
      />
      <DatePickerField
        label="Gas Bill Date"
        value={values.gasBillDate}
        onDateChange={(date) => setFieldValue('gasBillDate', date)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f8e8e8',
    padding: 16,
    borderRadius: 8,
    marginBottom: 50, // Added extra space at the bottom
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    fontFamily: 'EpundaSlab',
  },
});

export default GasBillSection;
