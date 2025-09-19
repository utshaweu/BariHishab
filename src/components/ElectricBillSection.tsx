import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DatePickerField, InputField } from '../../common/components'; // Fixed import path

interface ElectricBillSectionProps {
  values: any;
  setFieldValue: (field: string, value: any) => void;
}

const ElectricBillSection = ({ values, setFieldValue }: ElectricBillSectionProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionHeader}>Electric Bill</Text>
      <InputField
        label="Unit Price Used"
        keyboardType="numeric"
        value={values.unitPrice}
        onChangeText={(value) => setFieldValue('unitPrice', value)}
        placeholder="Unit Price"
      />
      <InputField
        label="Demand Charge"
        keyboardType="numeric"
        value={values.demandCharge}
        onChangeText={(value) => setFieldValue('demandCharge', value)}
        placeholder="Demand Charge"
      />
      <InputField
        label="VAT"
        keyboardType="numeric"
        value={values.vat}
        onChangeText={(value) => setFieldValue('vat', value)}
        placeholder="VAT"
      />
      <InputField
        label="Total Bill (Taka)"
        value={((parseFloat(values.unitPrice) || 0) + (parseFloat(values.demandCharge) || 0) + (parseFloat(values.vat) || 0)).toString()}
        readonly
      />
      <View style={styles.row}>
        <View style={styles.flex1}>
          <DatePickerField
            label="Current Date"
            value={values.currentBillFromDate}
            onDateChange={(date) => setFieldValue('currentBillFromDate', date)}
          />
        </View>
        <View style={styles.flex1}>
          <DatePickerField
            label="Past Date"
            value={values.currentBillToDate}
            onDateChange={(date) => setFieldValue('currentBillToDate', date)}
          />
        </View>
      </View>
      <View style={styles.row}>
        <InputField
          label="Present Reading"
          keyboardType="numeric"
          value={values.presentReading}
          onChangeText={(value) => setFieldValue('presentReading', value)}
          placeholder="Present Reading"
          containerStyle={styles.flex1}
        />
        <InputField
          label="Past Reading"
          keyboardType="numeric"
          value={values.pastReading}
          onChangeText={(value) => setFieldValue('pastReading', value)}
          placeholder="Past Reading"
          containerStyle={styles.flex1}
        />
      </View>
      <InputField
        label="Total Reading (auto)"
        value={((parseFloat(values.presentReading) || 0) - (parseFloat(values.pastReading) || 0)).toString()}
        readonly
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#e8f4f8',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    fontFamily: 'EpundaSlab',
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  flex1: {
    flex: 1,
  },
});

export default ElectricBillSection;
