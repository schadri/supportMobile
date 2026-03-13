import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    
    // Extraer campos de texto
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const device = formData.get('device') as string;
    const message = formData.get('message') as string;
    
    // Extraer archivo (imagen)
    const file = formData.get('file') as File | null;
    
    // Validar datos básicos
    if (!name || !email || !device) {
      return NextResponse.json(
        { error: 'Faltan campos obligatorios' },
        { status: 400 }
      );
    }

    // Configurar Nodemailer (Configuración SMTP del usuario)
    // El usuario debe configurar estas variables en .env.local
    const transporter = nodemailer.createTransport({
      service: 'gmail', // O el proveedor que decida el usuario, usualmente Gmail
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // App Password si es Gmail
      },
    });

    // Preparar el contenido del correo
    const mailOptions: nodemailer.SendMailOptions = {
      from: `"${name}" <${process.env.EMAIL_USER}>`, // El correo sale desde la cuenta autenticada
      to: process.env.EMAIL_TO || process.env.EMAIL_USER, // Enviar al correo de destino configurado (o a sí mismo por defecto)
      replyTo: email, // El "Responder a" será el correo del cliente
      subject: `Nueva Consulta Web: ${device}`,
      text: `
        Has recibido una nueva solicitud de reparación o cotización desde tu Landing Page.
        
        Detalles del Cliente:
        -------------------
        Nombre: ${name}
        Correo: ${email}
        Equipo y Problema: ${device}
        
        Mensaje o Detalles Extra:
        -------------------
        ${message || 'Sin mensaje adicional'}
      `,
      html: `
        <h2>Nueva Respuesta desde FRP KILL</h2>
        <p>Has recibido una nueva solicitud de reparación o cotización.</p>
        <hr />
        <ul>
            <li><strong>Nombre:</strong> ${name}</li>
            <li><strong>Correo:</strong> ${email}</li>
            <li><strong>Equipo y Problema:</strong> ${device}</li>
        </ul>
        <h3>Mensaje Adicional:</h3>
        <p>${message || '<em>Sin mensaje adicional</em>'}</p>
      `,
    };

    // Procesar el archivo adjunto si el cliente subió una imagen
    if (file && file.size > 0) {
      // Convertir el buffer del archivo para poder adjuntarlo
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      
      mailOptions.attachments = [
        {
          filename: file.name,
          content: buffer,
          contentType: file.type,
        },
      ];
    }

    // Enviar el correo
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: '¡Correo enviado con éxito!' },
      { status: 200 }
    );
    
  } catch (error) {
    console.error('Error enviando el correo:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor al enviar el mensaje' },
      { status: 500 }
    );
  }
}
