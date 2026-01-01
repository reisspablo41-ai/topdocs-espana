'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function ContactForm() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (!res.ok) {
                throw new Error('Something went wrong');
            }

            setSuccess(true);
            e.currentTarget.reset();
        } catch (err) {
            setError('Hubo un error al enviar el mensaje. Por favor intenta de nuevo.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <Card className="border-teal-200 bg-teal-50">
                <CardContent className="pt-6">
                    <div className="text-center space-y-4">
                        <h3 className="text-xl font-semibold text-teal-800">¡Mensaje enviado!</h3>
                        <p className="text-teal-700">
                            Gracias por contactarnos. Te responderemos a la brevedad posible en horario laboral español.
                        </p>
                        <Button
                            variant="outline"
                            className="mt-4 border-teal-600 text-teal-700 hover:bg-teal-100"
                            onClick={() => setSuccess(false)}
                        >
                            Enviar otro mensaje
                        </Button>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="border-zinc-200 shadow-sm">
            <CardHeader>
                <CardTitle>Formulario de pedido</CardTitle>
            </CardHeader>
            <CardContent>
                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                        <Label htmlFor="nombre">Nombre y apellidos</Label>
                        <Input id="nombre" name="nombre" placeholder="María García" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Correo electrónico</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="maria@empresa.es"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="servicio">Servicio español que necesitas</Label>
                        <Input
                            id="servicio"
                            name="servicio"
                            placeholder="Renovación de DNI en Madrid"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="mensaje">Contexto adicional</Label>
                        <Textarea
                            id="mensaje"
                            name="mensaje"
                            rows={4}
                            placeholder="Cuéntanos tu situación, plazos y provincia donde tramitarás."
                            required
                        />
                    </div>
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? 'Enviando...' : 'Enviar pedido'}
                    </Button>
                    <p className="text-xs text-zinc-500">
                        Al enviar aceptas que te contactemos desde contacto@topdocz.es para continuar con
                        el expediente en España.
                    </p>
                </form>
            </CardContent>
        </Card>
    );
}
