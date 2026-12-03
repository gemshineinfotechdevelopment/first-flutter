/// Application-wide constants, spacing tokens, and future API configuration.
class AppConstants {
  AppConstants._();

  static const String appName = 'Hungry Red';
  static const String appTagline = 'Cravings delivered fresh & fast';
  static const String appVersion = '1.0.0';

  // Future Node.js + Express + MongoDB API base URL
  static const String apiBaseUrl = 'https://api.hungryred.example.com/api/v1';
  static const Duration apiConnectTimeout = Duration(seconds: 15);
  static const Duration apiReceiveTimeout = Duration(seconds: 15);

  // SharedPreferences keys
  static const String prefSelectedLocation = 'selected_delivery_location';
  static const String prefFavoriteRestaurantIds = 'favorite_restaurant_ids';
  static const String prefRecentSearches = 'recent_searches';

  // Layout & Spacing tokens
  static const double spacingXs = 4.0;
  static const double spacingSm = 8.0;
  static const double spacingMd = 12.0;
  static const double spacingLg = 16.0;
  static const double spacingXl = 24.0;
  static const double spacingXxl = 32.0;

  static const double radiusSm = 8.0;
  static const double radiusMd = 12.0;
  static const double radiusLg = 16.0;
  static const double radiusXl = 24.0;

  static const double maxContentWidth = 1100.0;

  // Contact details
  static const String supportEmail = 'support@hungryred.com';
  static const String supportPhone = '+1 (800) 555-0199';
  static const String businessAddress =
      '420 Culinary Avenue, Suite 300, Downtown Food District, NY 10013';
}
