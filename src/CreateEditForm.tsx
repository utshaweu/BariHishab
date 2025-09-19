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
import HeaderSection from './components/HeaderSection';
import ElectricBillSection from './components/ElectricBillSection';
import GasBillSection from './components/GasBillSection';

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

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
    >
      {({ handleSubmit: onSubmit, values, setFieldValue }) => (
        <View style={styles.container}>
          <ScrollView contentContainerStyle={styles.scrollContent}>
            <Text style={styles.header}>Create / Edit Record</Text>

            <HeaderSection values={values} setFieldValue={setFieldValue} />
            <ElectricBillSection values={values} setFieldValue={setFieldValue} />
            <GasBillSection
              values={values}
              setFieldValue={setFieldValue}
              gasCompanies={gasCompanies}
              onAddGasCompany={(newCompany) => setGasCompanies([...gasCompanies, newCompany])}
            />
          </ScrollView>

          {/* Fixed Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.saveButton} onPress={() => onSubmit()}>
              <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => Alert.alert('Cancel', 'Back to Landing Page (not implemented)')}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  container: {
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
    fontFamily: 'EpundaSlab',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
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
    fontFamily: 'EpundaSlab',
    fontWeight: 'normal',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#eee',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginLeft: 8,
  },
  cancelButtonText: {
    fontFamily: 'EpundaSlab',
    fontWeight: 'normal',
  },
});

export default CreateEditForm;
