import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { prisma } from '@/lib/prisma';
import { serializeContact } from '@/lib/serializers';

export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  const contacts = await prisma.contactInquiry.findMany({
    orderBy: { createdAt: 'desc' },
  });
  return jsonWithCors({ contacts: contacts.map(serializeContact) });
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

    const referenceId = `HR-${Date.now().toString().slice(-5)}`;
    const inquiry = await prisma.contactInquiry.create({
      data: {
        id: `con_${Date.now()}`,
        referenceId,
        name: body.name.trim(),
        email: body.email.trim(),
        phone: body.phone?.trim() || '',
        subject: body.subject.trim(),
        message: body.message.trim(),
        status: 'New',
      },
    });

    return jsonWithCors(
      {
        success: true,
        referenceId,
        message: `Thank you, ${inquiry.name}! Your inquiry has been received. Our team will respond shortly.`,
        inquiry: serializeContact(inquiry),
      },
      201,
    );
  } catch {
    return errorWithCors('Invalid contact payload.');
  }
}
