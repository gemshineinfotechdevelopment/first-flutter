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
/// Currently serves curated local data; structured to swap directly to Dio endpoints.
class FoodService {
  const FoodService(this._apiClient);

  // Kept injected for future Node.js + Express + MongoDB GET calls, e.g.
  // `_apiClient.get('/home/catalog')`.
  // ignore: unused_field
  final ApiClient _apiClient;

  Future<HomeCatalogData> fetchHomeCatalog() async {
    // Simulates an asynchronous network call without blocking widget tests excessively.
    await Future<void>.delayed(const Duration(milliseconds: 150));

    return const HomeCatalogData(
      banners: MockData.banners,
      categories: MockData.categories,
      restaurants: MockData.restaurants,
      foodItems: MockData.foodItems,
      locations: MockData.locations,
    );
  }
}
