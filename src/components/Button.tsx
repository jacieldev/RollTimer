import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useSettings } from '../contexts/SettingsContext';
import { COLORS } from '../constants/defaults';

interface ButtonProps {
   title: string;
   onPress: () => void;
   variant?: 'primary' | 'secondary' | 'tertiary' | 'danger';
   disabled?: boolean;
   style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
   title,
   onPress,
   variant = 'primary',
   disabled = false,
   style,
}) => {
   const { settings } = useSettings();
   const theme = settings.theme;

   const getButtonStyle = (): ViewStyle => {
      const baseStyle: ViewStyle = {
         ...styles.button,
         opacity: disabled ? 0.5 : 1,
      };

      switch (variant) {
         case 'primary':
            return {
               ...baseStyle,
               backgroundColor: '#4CAF50',
            };
         case 'secondary':
            return {
               ...baseStyle,
               backgroundColor: theme === 'dark' ? '#424242' : '#E0E0E0',
            };
         case 'tertiary':
            return {
               ...baseStyle,
               backgroundColor: 'transparent',
               borderWidth: 1,
               borderColor: theme === 'dark' ? '#666' : '#999',
            };
         case 'danger':
            return {
               ...baseStyle,
               backgroundColor: '#F44336',
            };
         default:
            return baseStyle;
      }
   };

   const getTextStyle = (): TextStyle => {
      const baseTextStyle: TextStyle = {
         ...styles.buttonText,
         color: variant === 'tertiary'
            ? COLORS.text[theme]
            : '#FFFFFF',
      };
      return baseTextStyle;
   };

   return (
      <TouchableOpacity
         style={[getButtonStyle(), style]}
         onPress={onPress}
         disabled={disabled}
         activeOpacity={0.7}
      >
         <Text style={getTextStyle()}>{title}</Text>
      </TouchableOpacity>
   );
};

const styles = StyleSheet.create({
   button: {
      paddingVertical: 16,
      paddingHorizontal: 32,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 56,
   },
   buttonText: {
      fontSize: 18,
      fontWeight: '600',
   },
});
