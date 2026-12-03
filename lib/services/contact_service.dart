import '../shared/models/contact_message_model.dart';
import 'api_client.dart';

/// Result returned when submitting a Contact Us inquiry.
class ContactSubmissionResult {
  const ContactSubmissionResult({
    required this.success,
    required this.referenceId,
    required this.message,
  });

  final bool success;
  final String referenceId;
  final String message;
}

/// Service responsible for submitting Contact Us inquiries.
/// Ready for future Node.js + Express + MongoDB POST `/contact` integration.
class ContactService {
  const ContactService(this._apiClient);

  // Kept injected for future `_apiClient.post('/contact', data: payload.toJson())`.
  // ignore: unused_field
  final ApiClient _apiClient;

  Future<ContactSubmissionResult> submitContactMessage(
    ContactMessageModel payload,
  ) async {
    // Frontend-only simulation; swap with Dio POST once Express backend is deployed.
    await Future<void>.delayed(const Duration(milliseconds: 700));

    final timestampSuffix =
        DateTime.now().millisecondsSinceEpoch.toString().substring(7);
    return ContactSubmissionResult(
      success: true,
      referenceId: 'HR-$timestampSuffix',
      message:
          'Thank you, ${payload.name}! Your inquiry has been received. Our team will respond shortly.',
    );
  }
}
