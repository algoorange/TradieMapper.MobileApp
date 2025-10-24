import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface RolePickerProps {
  label?: string;
  value: 'poster' | 'tasker' | 'both';
  onChange: (role: 'poster' | 'tasker' | 'both') => void;
  error?: string;
}

const RolePicker: React.FC<RolePickerProps> = ({ label, value, onChange, error }) => {
  const roles = [
    { key: 'poster', title: 'Poster', description: 'I need tasks done' },
    { key: 'tasker', title: 'Tasker', description: 'I complete tasks' },
    { key: 'both', title: 'Both', description: 'Post & complete tasks' },
  ] as const;

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.roleContainer}>
        {roles.map((role) => (
          <TouchableOpacity
            key={role.key}
            style={[
              styles.roleOption,
              value === role.key && styles.roleOptionSelected,
            ]}
            onPress={() => onChange(role.key)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.roleTitle,
                value === role.key && styles.roleTitleSelected,
              ]}
            >
              {role.title}
            </Text>
            <Text
              style={[
                styles.roleDescription,
                value === role.key && styles.roleDescriptionSelected,
              ]}
            >
              {role.description}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  roleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  roleOption: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  roleOptionSelected: {
    borderColor: '#0ea5e9',
    backgroundColor: '#f0f9ff',
  },
  roleTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  roleTitleSelected: {
    color: '#0ea5e9',
  },
  roleDescription: {
    fontSize: 11,
    color: '#6b7280',
    textAlign: 'center',
  },
  roleDescriptionSelected: {
    color: '#0284c7',
  },
  errorText: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 4,
  },
});

export default RolePicker;

