import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

const ProductCard = ({ product, onPress }) => {
  const formatPrice = (price) => {
    return `Rp ${price.toLocaleString('id-ID')}`;
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>
        <Image source={product.image} style={styles.image} resizeMode="cover" />
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    margin: theme.spacing.sm,
    overflow: 'hidden',
    ...theme.shadows.medium,
  },
  imageContainer: {
    width: '100%',
    height: 160,
    backgroundColor: theme.colors.secondary,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  infoContainer: {
    padding: theme.spacing.md,
  },
  name: {
    fontSize: theme.fontSizes.md,
    fontWeight: '600',
    color: theme.colors.black,
    marginBottom: theme.spacing.xs,
  },
  category: {
    fontSize: theme.fontSizes.xs,
    color: theme.colors.gray,
    marginBottom: theme.spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  price: {
    fontSize: theme.fontSizes.lg,
    fontWeight: 'bold',
    color: theme.colors.accent,
  },
});

export default ProductCard;
