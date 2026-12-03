import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { getDb } from '@/lib/store';

export async function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  const db = getDb();
  return jsonWithCors({ contacts: db.contacts });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      subject?: string;
      message?: string;
    };

    if (
      !body.name?.trim() ||
      !body.email?.trim() ||
      !body.subject?.trim() ||
      !body.message?.trim()
    ) {
      return errorWithCors('Name, email, subject, and message are required.');
    }

    const db = getDb();
    const referenceId = `HR-${Date.now().toString().slice(-5)}`;
    const inquiry = {
      id: `con_${Date.now()}`,
      referenceId,
      name: body.name.trim(),
      email: body.email.trim(),
      phone: body.phone?.trim() || '',
      subject: body.subject.trim(),
      message: body.message.trim(),
      status: 'New' as const,
      createdAt: new Date().toISOString(),
    };

    db.contacts.unshift(inquiry);

    return jsonWithCors(
      {
        success: true,
        referenceId,
        message: `Thank you, ${inquiry.name}! Your inquiry has been received. Our team will respond shortly.`,
        inquiry,
      },
      201,
    );
  } catch {
    return errorWithCors('Invalid contact payload.');
  }
}
