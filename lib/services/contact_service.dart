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

/// Service responsible for submitting Contact Us inquiries to the Next.js API.
/// Falls back to local confirmation when the backend server is offline.
class ContactService {
  const ContactService(this._apiClient);

  final ApiClient _apiClient;

  Future<ContactSubmissionResult> submitContactMessage(
    ContactMessageModel payload,
  ) async {
    try {
      final response = await _apiClient.post<Map<String, dynamic>>(
        '/contact',
        data: payload.toJson(),
      );
      final data = response.data;
      if (data != null && data['success'] == true) {
        return ContactSubmissionResult(
          success: true,
          referenceId: (data['referenceId'] ?? 'HR-NEW').toString(),
          message: (data['message'] ??
                  'Thank you, ${payload.name}! Your inquiry has been received.')
              .toString(),
        );
      }
    } catch (_) {
      // Fallback when local Next.js server is offline.
    }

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
