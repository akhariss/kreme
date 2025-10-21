import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  ScrollView,
  StatusBar,
  Dimensions, // <<< Necessary for full-screen height
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import ButtonPrimary from '../components/ButtonPrimary';
import { theme } from '../theme/theme';

// Get the device screen height dynamically for the full-screen effect
const screenHeight = Dimensions.get('window').height; 

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Status bar icons set to light for contrast */}
      <StatusBar barStyle="light-content" />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* HERO SECTION: ImageBackground set to full screen height */}
        <ImageBackground
          source={require('../../assets/images/hero-dessert.png')}
          style={styles.heroSection} // Uses dynamic height
          resizeMode="cover"
        >
          {/* LinearGradient Overlay */}
          <LinearGradient
            colors={['rgba(247, 199, 217, 0.6)', 'rgba(232, 163, 184, 0.8)']}
            style={styles.overlay}
          >
            <View style={styles.heroContent}>
              
              {/* BRAND NAME - Playfair Style (Serif, Bold, Spacing) */}
              <Text style={styles.brandName}>Kremé</Text>
              <Text style={styles.brandSubtitle}>Dessert House</Text>
              
              {/* TAGLINE - Subtle and Elegant */}
              <Text style={styles.tagline}>The Art of Pâtisserie.</Text> 
              
              {/* DESCRIPTION - Focus on Quality and Elegance */}
              <Text style={styles.description}>
                Discover our collection of *haute pâtisserie*. Handcrafted and presented with a delicate blend of French tradition and contemporary elegance.
              </Text>
              
              <ButtonPrimary
                title="EXPLORE COLLECTION" // Changed button text
                onPress={() => navigation.navigate('Catalog')}
                style={styles.exploreButton}
              />
            </View>
          </LinearGradient>
        </ImageBackground>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.secondary,
  },
  scrollContent: {
    flexGrow: 1,
  },
  heroSection: {
    // Full screen height implementation
    height: screenHeight, 
    width: '100%',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroContent: {
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  
  // *** LUXURY TYPOGRAPHY STYLES (for Playfair Display effect) ***
  brandName: {
    fontSize: theme.fontSizes.xxxl + 20,
    fontWeight: 'bold', 
    // fontFamily: 'PlayfairDisplay-Bold', 
    color: theme.colors.white,
    letterSpacing: 4, 
    textShadowColor: 'rgba(0, 0, 0, 0.4)', 
    textShadowOffset: { width: 0, height: 3 }, 
    textShadowRadius: 6,
  },
  brandSubtitle: {
    fontSize: theme.fontSizes.xl,
    // fontFamily: 'Lato-Regular', 
    color: theme.colors.white,
    letterSpacing: 6, 
    marginBottom: theme.spacing.lg * 2, 
  },
  
  // *** TAGLINE - Subtle Serif Style ***
  tagline: {
    fontSize: theme.fontSizes.lg + 2, 
    // fontFamily: 'PlayfairDisplay-Italic', 
    color: theme.colors.white,
    marginBottom: theme.spacing.xl,
    fontWeight: 'normal', 
    letterSpacing: 1, 
    fontStyle: 'italic', // Adds a classic, luxurious touch
  },
  
  // *** DESCRIPTION - Clean and Readable Sans-serif Style ***
  description: {
    fontSize: theme.fontSizes.md,
    // fontFamily: 'Lato-Regular', 
    color: theme.colors.white,
    textAlign: 'center',
    marginBottom: theme.spacing.xxl, 
    lineHeight: 28, // Increased line height for elegant readability
    paddingHorizontal: theme.spacing.lg,
  },
  
  exploreButton: {
    minWidth: 250, 
  },
  // ... (Other feature styles are kept but not displayed for brevity)
  featuresSection: {
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.secondary,
  },
  sectionTitle: {
    fontSize: theme.fontSizes.xxl,
    fontWeight: 'bold',
    color: theme.colors.black,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
  },
  featuresGrid: {
    gap: theme.spacing.md,
  },
  featureCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    ...theme.shadows.medium,
  },
  featureIcon: {
    fontSize: 48,
    marginBottom: theme.spacing.md,
  },
  featureTitle: {
    fontSize: theme.fontSizes.lg,
    fontWeight: 'bold',
    color: theme.colors.black,
    marginBottom: theme.spacing.sm,
  },
  featureText: {
    fontSize: theme.fontSizes.sm,
    color: theme.colors.gray,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default HomeScreen;