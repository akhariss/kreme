import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../theme/theme';

const AboutScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView>
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.darkPink]}
          style={styles.headerGradient}
        >
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>K</Text>
          </View>
          <Text style={styles.brandName}>Kremé Dessert House</Text>
          <Text style={styles.tagline}>Where Luxury Meets Sweetness</Text>
        </LinearGradient>

        <View style={styles.contentContainer}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Our Story</Text>
            <Text style={styles.paragraph}>
              Kremé Dessert House was born from a passion for creating exquisite
              desserts that celebrate the art of French patisserie. Each creation
              is a masterpiece, carefully crafted to bring joy and elegance to
              every moment.
            </Text>
            <Text style={styles.paragraph}>
              We believe that desserts are more than just sweet treats – they are
              experiences to be savored, memories to be created, and luxuries to
              be enjoyed.
            </Text>
          </View>

          <View style={styles.imageContainer}>
            <Image
              source={require('../../assets/images/about-interior.png')}
              style={styles.interiorImage}
              resizeMode="cover"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Our Philosophy</Text>
            <View style={styles.philosophyItem}>
              <Ionicons name="leaf-outline" size={24} color={theme.colors.accent} />
              <View style={styles.philosophyText}>
                <Text style={styles.philosophyTitle}>Quality First</Text>
                <Text style={styles.philosophyDescription}>
                  We use only the finest ingredients from trusted sources
                </Text>
              </View>
            </View>
            <View style={styles.philosophyItem}>
              <Ionicons name="heart-outline" size={24} color={theme.colors.accent} />
              <View style={styles.philosophyText}>
                <Text style={styles.philosophyTitle}>Crafted with Love</Text>
                <Text style={styles.philosophyDescription}>
                  Every dessert is made with care and attention to detail
                </Text>
              </View>
            </View>
            <View style={styles.philosophyItem}>
              <Ionicons name="star-outline" size={24} color={theme.colors.accent} />
              <View style={styles.philosophyText}>
                <Text style={styles.philosophyTitle}>Timeless Elegance</Text>
                <Text style={styles.philosophyDescription}>
                  Combining classic techniques with modern innovation
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Visit Us</Text>
            <View style={styles.contactItem}>
              <Ionicons name="location-outline" size={24} color={theme.colors.primary} />
              <Text style={styles.contactText}>
                123 Avenue des Champs-Élysées{'\n'}Jakarta Selatan, Indonesia
              </Text>
            </View>
            <View style={styles.contactItem}>
              <Ionicons name="call-outline" size={24} color={theme.colors.primary} />
              <Text style={styles.contactText}>+62 21 1234 5678</Text>
            </View>
            <View style={styles.contactItem}>
              <Ionicons name="mail-outline" size={24} color={theme.colors.primary} />
              <Text style={styles.contactText}>hello@kremedessert.com</Text>
            </View>
            <View style={styles.contactItem}>
              <Ionicons name="time-outline" size={24} color={theme.colors.primary} />
              <Text style={styles.contactText}>
                Mon - Sun: 10:00 AM - 9:00 PM
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  headerGradient: {
    padding: theme.spacing.xl,
    paddingTop: theme.spacing.xxl + 20,
    paddingBottom: theme.spacing.xxl,
    alignItems: 'center',
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: theme.colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    ...theme.shadows.large,
  },
  logoText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  brandName: {
    fontSize: theme.fontSizes.xxl,
    fontWeight: 'bold',
    color: theme.colors.white,
    marginBottom: theme.spacing.sm,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: theme.fontSizes.md,
    color: theme.colors.white,
    letterSpacing: 1.5,
  },
  contentContainer: {
    padding: theme.spacing.xl,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.fontSizes.xl,
    fontWeight: 'bold',
    color: theme.colors.black,
    marginBottom: theme.spacing.md,
  },
  paragraph: {
    fontSize: theme.fontSizes.md,
    color: theme.colors.gray,
    lineHeight: 24,
    marginBottom: theme.spacing.md,
  },
  imageContainer: {
    marginBottom: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    ...theme.shadows.medium,
  },
  interiorImage: {
    width: '100%',
    height: 200,
  },
  philosophyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  philosophyText: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  philosophyTitle: {
    fontSize: theme.fontSizes.md,
    fontWeight: '600',
    color: theme.colors.black,
    marginBottom: theme.spacing.xs,
  },
  philosophyDescription: {
    fontSize: theme.fontSizes.sm,
    color: theme.colors.gray,
    lineHeight: 20,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  contactText: {
    fontSize: theme.fontSizes.md,
    color: theme.colors.gray,
    marginLeft: theme.spacing.md,
    flex: 1,
    lineHeight: 22,
  },
});

export default AboutScreen;
