import 'package:material_ui/material_ui.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:first_flutter/app.dart';
import 'package:first_flutter/core/constants/mock_data.dart';
import 'package:first_flutter/services/service_providers.dart';
import 'package:first_flutter/shared/widgets/bottom_navigation.dart';
import 'package:first_flutter/shared/widgets/category_card.dart';
import 'package:first_flutter/shared/widgets/custom_app_bar.dart';
import 'package:first_flutter/shared/widgets/custom_button.dart';
import 'package:first_flutter/shared/widgets/custom_text_field.dart';
import 'package:first_flutter/shared/widgets/food_item_card.dart';
import 'package:first_flutter/shared/widgets/promotional_banner.dart';
import 'package:first_flutter/shared/widgets/restaurant_card.dart';
import 'package:first_flutter/shared/widgets/section_title.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  GoogleFonts.config.allowRuntimeFetching = false;

  group('Hungry Red App Navigation & Screens', () {
    late SharedPreferences prefs;

    setUp(() async {
      SharedPreferences.setMockInitialValues({});
      prefs = await SharedPreferences.getInstance();
    });

    testWidgets(
      'navigates smoothly between Home, About, and Contact via BottomNavigation',
      (tester) async {
        await tester.pumpWidget(
          ProviderScope(
            overrides: [
              sharedPreferencesProvider.overrideWithValue(prefs),
            ],
            child: const HungryRedApp(),
          ),
        );

        // Wait for simulated catalog load on Home
        await tester.pump(const Duration(milliseconds: 250));
        await tester.pump();

        expect(find.text('Hungry Red'), findsWidgets);
        expect(find.text('Search for food or restaurants'), findsOneWidget);
        expect(find.text('Food Categories'), findsOneWidget);
        expect(find.text('South Indian'), findsOneWidget);
        expect(find.text('Biryani'), findsOneWidget);

        await tester.dragUntilVisible(
          find.text('Popular Right Now'),
          find.byType(CustomScrollView),
          const Offset(0, -200),
        );
        expect(find.text("Today's Special"), findsOneWidget);
        expect(find.text('Popular Right Now'), findsOneWidget);

        // Navigate to About page
        await tester.tap(find.text('About'));
        await tester.pump();
        await tester.pump(const Duration(milliseconds: 200));

        expect(find.text('About Us'), findsOneWidget);
        expect(find.text('Our Story'), findsOneWidget);
        expect(find.text('Our Mission'), findsOneWidget);
        expect(find.text('Our Vision'), findsOneWidget);
        expect(find.text('Why Choose Hungry Red?'), findsOneWidget);

        // Navigate to Contact page
        await tester.tap(find.text('Contact'));
        await tester.pump();
        await tester.pump(const Duration(milliseconds: 200));

        expect(find.text('Contact Us'), findsWidgets);
        expect(find.text('Send us a message'), findsOneWidget);
        expect(find.text('Submit Message'), findsOneWidget);

        // Validate empty Contact form submission
        await tester.dragUntilVisible(
          find.text('Submit Message'),
          find.byType(SingleChildScrollView).last,
          const Offset(0, -150),
        );
        await tester.pumpAndSettle();
        await tester.tap(find.text('Submit Message'));
        await tester.pump();

        expect(find.text('Please enter your name'), findsOneWidget);
        expect(find.text('Please enter your email address'), findsOneWidget);

        // Fill valid Contact form and submit
        await tester.enterText(
          find.widgetWithText(TextFormField, 'Enter your full name'),
          'Aarav Sharma',
        );
        await tester.enterText(
          find.widgetWithText(TextFormField, 'you@example.com'),
          'aarav@example.com',
        );
        await tester.enterText(
          find.widgetWithText(TextFormField, '+1 555 010 9988'),
          '+1 555 123 4567',
        );
        await tester.enterText(
          find.widgetWithText(
            TextFormField,
            'Order inquiry, restaurant partnership, or feedback',
          ),
          'Partnership Inquiry',
        );
        await tester.enterText(
          find.widgetWithText(TextFormField, 'Write your message here...'),
          'We would love to list our kitchen on Hungry Red soon.',
        );
        await tester.pumpAndSettle();

        await tester.dragUntilVisible(
          find.text('Submit Message'),
          find.byType(SingleChildScrollView).last,
          const Offset(0, -150),
        );
        await tester.pumpAndSettle();
        await tester.tap(find.text('Submit Message'));
        await tester.pump();
        await tester.pump(const Duration(milliseconds: 800));

        expect(
          find.textContaining('Thank you, Aarav Sharma!'),
          findsOneWidget,
        );

        // Navigate back to Home (scroll position preserved by StatefulShellRoute)
        await tester.tap(find.text('Home'));
        await tester.pump();
        expect(find.text('Popular Right Now'), findsOneWidget);
      },
    );
  });

  group('Reusable Shared Widgets', () {
    testWidgets('renders all 9 required shared widgets with constructor params',
        (tester) async {
      var tapped = false;

      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            appBar: const CustomAppBar(
              title: 'Test Bar',
              showBrandBadge: true,
            ),
            bottomNavigationBar: BottomNavigation(
              currentIndex: 0,
              onTap: (_) {},
            ),
            body: SingleChildScrollView(
              child: Column(
                children: [
                  const SectionTitle(
                    title: 'Featured',
                    subtitle: 'Top picks',
                  ),
                  CustomButton(
                    title: 'Place Order',
                    onPressed: () => tapped = true,
                  ),
                  const CustomTextField(
                    label: 'Search',
                    hintText: 'Type here',
                  ),
                  const PromotionalBanner(
                    banners: MockData.banners,
                    autoPlay: false,
                  ),
                  CategoryCard(
                    image: MockData.categories.first.imageUrl,
                    title: 'Pizza',
                    isSelected: true,
                    onTap: () {},
                  ),
                  RestaurantCard(
                    image: MockData.restaurants.first.imageUrl,
                    name: 'Test Kitchen',
                    rating: 4.8,
                    deliveryTime: '20 mins',
                    cuisine: 'Pizza • Italian',
                  ),
                  FoodItemCard(
                    image: MockData.foodItems.first.imageUrl,
                    name: 'Margherita',
                    price: 199,
                    rating: 4.7,
                  ),
                ],
              ),
            ),
          ),
        ),
      );

      expect(find.text('Test Bar'), findsOneWidget);
      expect(find.text('Featured'), findsOneWidget);
      expect(find.text('Place Order'), findsOneWidget);
      expect(find.text('Pizza'), findsOneWidget);
      expect(find.text('Test Kitchen'), findsOneWidget);
      expect(find.text('Margherita'), findsOneWidget);
      expect(find.text('₹199'), findsOneWidget);

      await tester.tap(find.text('Place Order'));
      expect(tapped, isTrue);
    });
  });
}
