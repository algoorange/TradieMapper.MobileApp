import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  TouchableOpacityProps,
  StyleSheet,
} from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  loading = false,
  fullWidth = false,
  disabled,
  style,
  ...rest
}) => {
  const getButtonStyle = () => {
    const styles = [buttonStyles.base];

    // Variant styles
    if (variant === 'primary') styles.push(buttonStyles.primary);
    if (variant === 'secondary') styles.push(buttonStyles.secondary);
    if (variant === 'outline') styles.push(buttonStyles.outline);
    if (variant === 'danger') styles.push(buttonStyles.danger);

    // Size styles
    if (size === 'small') styles.push(buttonStyles.small);
    if (size === 'medium') styles.push(buttonStyles.medium);
    if (size === 'large') styles.push(buttonStyles.large);

    // Full width
    if (fullWidth) styles.push(buttonStyles.fullWidth);

    // Disabled
    if (disabled || loading) styles.push(buttonStyles.disabled);

    return styles;
  };

  const getTextStyle = () => {
    const styles = [buttonStyles.text];

    if (variant === 'primary' || variant === 'danger') {
      styles.push(buttonStyles.textLight);
    } else {
      styles.push(buttonStyles.textDark);
    }

    if (size === 'small') styles.push(buttonStyles.textSmall);
    if (size === 'large') styles.push(buttonStyles.textLarge);

    return styles;
  };

  return (
    <TouchableOpacity
      style={[...getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' ? '#0ea5e9' : '#ffffff'} />
      ) : (
        <Text style={getTextStyle()}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const buttonStyles = StyleSheet.create({
  base: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  primary: {
    backgroundColor: '#0ea5e9',
  },
  secondary: {
    backgroundColor: '#6b7280',
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#0ea5e9',
  },
  danger: {
    backgroundColor: '#ef4444',
  },
  small: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  medium: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  large: {
    paddingVertical: 16,
    paddingHorizontal: 32,
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontWeight: '600',
    fontSize: 16,
  },
  textLight: {
    color: '#ffffff',
  },
  textDark: {
    color: '#0ea5e9',
  },
  textSmall: {
    fontSize: 14,
  },
  textLarge: {
    fontSize: 18,
  },
});

export default Button;

