import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  whatsapp: z.string().optional(),
  projectType: z.string().min(1),
  budget: z.string().min(1),
  message: z.string().min(20),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = contactSchema.parse(body);

    const FORMSPREE_ENDPOINT = process.env.FORMSPREE_ENDPOINT;
    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'sebasweb2000@gmail.com';

    if (FORMSPREE_ENDPOINT) {
      const formData = new FormData();
      formData.append('name', validatedData.name);
      formData.append('email', validatedData.email);
      formData.append('whatsapp', validatedData.whatsapp || '');
      formData.append('projectType', validatedData.projectType);
      formData.append('budget', validatedData.budget);
      formData.append('message', validatedData.message);

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        return NextResponse.json({ success: true });
      }
    }

    if (RESEND_API_KEY) {
      const { Resend } = await import('resend');
      const resend = new Resend(RESEND_API_KEY);

      await resend.emails.send({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [CONTACT_EMAIL],
        subject: `Nuevo contacto desde portafolio: ${validatedData.name}`,
        html: `
          <h2>Nuevo mensaje de contacto</h2>
          <p><strong>Nombre:</strong> ${validatedData.name}</p>
          <p><strong>Email:</strong> ${validatedData.email}</p>
          <p><strong>WhatsApp:</strong> ${validatedData.whatsapp || 'No proporcionado'}</p>
          <p><strong>Tipo de proyecto:</strong> ${validatedData.projectType}</p>
          <p><strong>Presupuesto:</strong> ${validatedData.budget}</p>
          <p><strong>Mensaje:</strong></p>
          <p>${validatedData.message.replace(/\n/g, '<br>')}</p>
        `,
      });

      return NextResponse.json({ success: true });
    }

    console.log('Contact form submission:', validatedData);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Validation failed', details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}