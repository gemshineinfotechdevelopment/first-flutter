import '../core/constants/mock_data.dart';
import '../shared/models/banner_model.dart';
import '../shared/models/category_model.dart';
import '../shared/models/food_item_model.dart';
import '../shared/models/location_model.dart';
import '../shared/models/restaurant_model.dart';
import 'api_client.dart';

/// Aggregated payload for the Home screen.
class HomeCatalogData {
  const HomeCatalogData({
    required this.banners,
    required this.categories,
    required this.restaurants,
    required this.foodItems,
    required this.locations,
  });

  final List<BannerModel> banners;
  final List<CategoryModel> categories;
  final List<RestaurantModel> restaurants;
  final List<FoodItemModel> foodItems;
  final List<LocationModel> locations;
}

/// Service handling food, category, and restaurant data retrieval.
/// Fetches live data from the Next.js `/home/catalog` endpoint and gracefully
/// falls back to [MockData] if the local API server is offline.
class FoodService {
  const FoodService(this._apiClient);

  final ApiClient _apiClient;

  Future<HomeCatalogData> fetchHomeCatalog() async {
    try {
      final response = await _apiClient.get<Map<String, dynamic>>(
        '/home/catalog',
      );
      final data = response.data;
      if (data != null) {
        return HomeCatalogData(
          banners: _parseList(data['banners'], BannerModel.fromJson),
          categories: _parseList(data['categories'], CategoryModel.fromJson),
          restaurants: _parseList(
            data['restaurants'],
            RestaurantModel.fromJson,
          ),
          foodItems: _parseList(data['foodItems'], FoodItemModel.fromJson),
          locations: _parseList(data['locations'], LocationModel.fromJson),
        );
      }
    } catch (_) {
      // Fallback to local mock catalog when Next.js API is not running.
    }

    return const HomeCatalogData(
      banners: MockData.banners,
      categories: MockData.categories,
      restaurants: MockData.restaurants,
      foodItems: MockData.foodItems,
      locations: MockData.locations,
    );
  }

  List<T> _parseList<T>(
    Object? raw,
    T Function(Map<String, dynamic>) mapper,
  ) {
    if (raw is! List) return const [];
    return raw
        .whereType<Map<String, dynamic>>()
        .map(mapper)
        .toList();
  }
}
