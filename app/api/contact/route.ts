
import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
    try {
        const { nombre, email, servicio, mensaje } = await req.json();

        const subject = `Nueva solicitud de: ${nombre} - ${servicio}`;
        const htmlContent = `
      <h1>Nueva Solicitud</h1>
      <p><strong>Nombre:</strong> ${nombre}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Servicio:</strong> ${servicio}</p>
      <p><strong>Mensaje:</strong></p>
      <p>${mensaje}</p>
    `;

        const data = await resend.emails.send({
            from: 'Top Docz España <contacto@topdocz.es>',
            to: ['contacto@topdocz.es'],
            replyTo: email,
            subject: subject,
            html: htmlContent,
        });

        if (data.error) {
            return NextResponse.json({ error: data.error }, { status: 400 });
        }

        return NextResponse.json({ message: 'Email sent successfully', data });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
