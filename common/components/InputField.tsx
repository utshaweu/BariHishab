import React from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';

interface InputFieldProps extends TextInputProps {
  label: string;
  style?: any;
  containerStyle?: any;
  readonly?: boolean;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  style,
  containerStyle,
  readonly = false,
  ...props
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <Text>{label}</Text>
      <TextInput
        style={[
          styles.input,
          readonly && styles.inputReadonly,
          style,
        ]}
        editable={!readonly}
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 8,
    marginTop: 4,
    backgroundColor: '#fff',
  },
  inputReadonly: {
    backgroundColor: '#eee',
  },
});
