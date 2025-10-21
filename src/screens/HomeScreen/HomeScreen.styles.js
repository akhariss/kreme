import { StyleSheet, Dimensions } from 'react-native';
import { theme } from '../../theme/theme';

const screenHeight = Dimensions.get('window').height; 

export const styles = StyleSheet.create({
  // LAYOUT & CONTAINER STYLES
  container: {
    flex: 1,
    backgroundColor: theme.colors.secondary,
  },
  scrollContent: {
    flexGrow: 1,
  },
  heroSection: {
    height: screenHeight, // Full screen height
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
  
  // VISUAL OVERRIDES & UNIQUE EFFECTS (Override dari ThemeText)
  brandName: {
    letterSpacing: 4, // Layout style
    textShadowColor: 'rgba(0, 0, 0, 0.4)', 
    textShadowOffset: { width: 0, height: 3 }, 
    textShadowRadius: 6,
    marginBottom: theme.spacing.sm,
  },
  brandSubtitle: {
    letterSpacing: 6, 
    marginBottom: theme.spacing.lg * 2, 
  },
  tagline: {
    marginBottom: theme.spacing.xl * 1.5,
    letterSpacing: 2.5, // Sedikit diperkuat
  },
  description: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xxl, 
  },
  exploreButton: {
    minWidth: 250, 
  },
});