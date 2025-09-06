import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Formik } from 'formik';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DatePickerField, InputField, SelectField } from '../common/components';

const initialGasCompanies = [
  'Petronas 12L',
  'Unilever 12.5L',
];

interface FormValues {
  houseRentDate: Date;
  rentAmount: string;
  serviceCharge: string;
  serviceChargeDate: Date;
  unitPrice: string;
  demandCharge: string;
  vat: string;
  currentBillFromDate: Date;
  currentBillToDate: Date;
  pastReading: string;
  presentReading: string;
  gasBillAmount: string;
  gasBillCompany: string;
  gasBillDate: Date;
}

const initialValues: FormValues = {
  houseRentDate: new Date(),
  rentAmount: '',
  serviceCharge: '',
  serviceChargeDate: new Date(),
  unitPrice: '',
  demandCharge: '',
  vat: '',
  currentBillFromDate: new Date(),
  currentBillToDate: new Date(),
  pastReading: '',
  presentReading: '',
  gasBillAmount: '',
  gasBillCompany: '',
  gasBillDate: new Date(),
};

const CreateEditForm = () => {
  const [gasCompanies, setGasCompanies] = useState(initialGasCompanies);

  const handleSubmit = async (values: FormValues) => {
    try {
      const totalBill =
        (parseFloat(values.unitPrice) || 0) +
        (parseFloat(values.demandCharge) || 0) +
        (parseFloat(values.vat) || 0);

      const totalReading =
        (parseFloat(values.presentReading) || 0) - (parseFloat(values.pastReading) || 0);

      const record = {
        ...values,
        totalBill,
        totalReading,
      };

      const prev = JSON.parse(
        (await AsyncStorage.getItem('barihishab-records')) || '[]',
      );
      prev.push(record);
      await AsyncStorage.setItem('barihishab-records', JSON.stringify(prev));
      Alert.alert('Success', 'Record saved!');
    } catch (e) {
      Alert.alert('Error', 'Failed to save record.');
    }
  };

  // No date picker handlers needed as they're handled in the DatePickerField component

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
    >
      {({ handleSubmit: onSubmit, values, setFieldValue }) => (
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.header}>Create / Edit Record</Text>

          {/* House Rent Date */}
          <DatePickerField
            label="House Rent Date"
            value={values.houseRentDate}
            onDateChange={(date) => setFieldValue('houseRentDate', date)}
          />

          {/* Rent Amount */}
          <InputField
            label="Rent Amount"
            keyboardType="numeric"
            value={values.rentAmount}
            onChangeText={(value) => setFieldValue('rentAmount', value)}
            placeholder="Enter rent amount"
          />

          {/* Service Charge */}
          <InputField
            label="Service Charge"
            keyboardType="numeric"
            value={values.serviceCharge}
            onChangeText={(value) => setFieldValue('serviceCharge', value)}
            placeholder="Enter service charge"
          />

          {/* Service Charge Date */}
          <DatePickerField
            label="Service Charge Date"
            value={values.serviceChargeDate}
            onDateChange={(date) => setFieldValue('serviceChargeDate', date)}
          />

          {/* Electric Bill Section */}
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
            value={(
              (parseFloat(values.unitPrice) || 0) +
              (parseFloat(values.demandCharge) || 0) +
              (parseFloat(values.vat) || 0)
            ).toString()}
            readonly
          />
          <View style={styles.inputGroupRow}>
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
          <View style={styles.inputGroupRow}>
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
            value={(
              (parseFloat(values.presentReading) || 0) -
              (parseFloat(values.pastReading) || 0)
            ).toString()}
            readonly
          />

          {/* Gas Bill Section */}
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
            onAddOption={(newCompany) => {
              setGasCompanies([...gasCompanies, newCompany]);
            }}
            placeholder="Select Company"
          />
          <DatePickerField
            label="Gas Bill Date"
            value={values.gasBillDate}
            onDateChange={(date) => setFieldValue('gasBillDate', date)}
          />

          {/* Actions */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.saveButton} onPress={() => onSubmit()}>
              <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() =>
                Alert.alert('Cancel', 'Back to Landing Page (not implemented)')
              }
            >
              <Text>Cancel</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  flex1: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
  },
  inputGroupRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    gap: 12,
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#007bff',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginRight: 8,
  },
  saveButtonText: {
    color: '#fff',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#eee',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginLeft: 8,
    marginTop: 0,
  },
});

export default CreateEditForm;
