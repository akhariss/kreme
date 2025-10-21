import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { theme } from '../../theme/theme';

const ThemeText = ({ variant, style, children, ...props }) => {
  const textStyle = [
    styles.base,
    // Style berdasarkan variant yang diminta
    variant === 'brandName' && styles.brandName,
    variant === 'subtitle' && styles.subtitle,
    variant === 'tagline' && styles.tagline,
    variant === 'description' && styles.description,
    
    // Menerima style override dari props (yang spesifik di HomeScreen)
    style,
  ];

  return (
    <Text style={textStyle} {...props}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  base: {
    color: theme.colors.white,
    // Anda bisa menentukan fontFamily default di sini jika sudah di-load
    // fontFamily: 'Lato-Regular',
  },
  brandName: {
    fontSize: theme.fontSizes.xxxl + 20,
    fontWeight: 'bold', 
    // fontFamily: 'PlayfairDisplay-Bold', // Asumsi: Playfair Display
  },
  subtitle: {
    fontSize: theme.fontSizes.xl,
    // fontFamily: 'Lato-Regular', // Sans-serif untuk subtitle
    fontWeight: 'normal',
  },
  tagline: {
    fontSize: theme.fontSizes.lg, 
    // fontFamily: 'PlayfairDisplay-Normal',
    fontWeight: 'normal',
    letterSpacing: 2, 
  },
  description: {
    fontSize: theme.fontSizes.md,
    // fontFamily: 'Lato-Regular', // Sans-serif untuk body
    lineHeight: 28,
    textAlign: 'center',
  },
});

export default ThemeText;