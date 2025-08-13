import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Caption, H6 } from '../../ui/Text';

type DownloadMethod = 'local' | 'googledrive';

interface MethodSelectorProps {
  selectedMethod: DownloadMethod;
  onMethodChange: (method: DownloadMethod) => void;
}

export const MethodSelector: React.FC<MethodSelectorProps> = ({ 
  selectedMethod, 
  onMethodChange 
}) => (
  <View style={methodStyles.container}>
    <H6 style={methodStyles.title}>Download Method</H6>
    <View style={methodStyles.buttonContainer}>
      <TouchableOpacity
        style={[
          methodStyles.methodButton,
          selectedMethod === 'local' && methodStyles.selectedMethod
        ]}
        onPress={() => onMethodChange('local')}
      >
        <Text style={methodStyles.methodIcon}>📱</Text>
        <Caption style={[
          methodStyles.methodText,
          selectedMethod === 'local' && methodStyles.selectedMethodText
        ]}>
          Local Download
        </Caption>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[
          methodStyles.methodButton,
          selectedMethod === 'googledrive' && methodStyles.selectedMethod
        ]}
        onPress={() => onMethodChange('googledrive')}
      >
        <Text style={methodStyles.methodIcon}>☁️</Text>
        <Caption style={[
          methodStyles.methodText,
          selectedMethod === 'googledrive' && methodStyles.selectedMethodText
        ]}>
          Google Drive
        </Caption>
      </TouchableOpacity>
    </View>
  </View>
);

const methodStyles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 15,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 16,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  methodButton: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e9ecef',
  },
  selectedMethod: {
    backgroundColor: '#e8f5e8',
    borderColor: '#27AE60',
  },
  methodIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  methodText: {
    color: '#495057',
  },
  selectedMethodText: {
    color: '#27AE60',
    fontWeight: '600',
  },
});
