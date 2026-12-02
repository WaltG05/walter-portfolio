import { render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { Button } from '@/components/Button';
import userEvent from "@testing-library/user-event";

describe('Button', () => {
    test('muestra el contenido que recibe', () => {
        render(<Button>Contactarme</Button>)
        expect(screen.getByRole('button', { name: 'Contactarme' })).toBeInTheDocument()
    })
    test('aplica el tamaño por defecto', () => {
        render(<Button>Hola</Button>)
        expect(screen.getByRole('button', { name: 'Hola' })).toHaveClass('px-6', 'py-3')
    })
    test('aplica el tamaño sm', () => {
        render(<Button size="sm">Pequeño</Button>)
        expect(screen.getByRole('button', { name: 'Pequeño' })).toHaveClass('px-4', 'py-2')
    })
    test('suma las clases extra que recibe', () => {
        render(<Button className="mi-clase">Mi clase</Button>)
        const boton = screen.getByRole('button', { name: 'Mi clase' })

        expect(boton).toHaveClass('mi-clase')
        expect(boton).toHaveClass('px-6')
    })
    test('la variante outline agrega borde', () => {
        render(<Button variant="outline">Outline</Button>)
        expect(screen.getByRole('button', { name: 'Outline' })).toHaveClass('border')
    })
    test('el botón común no tiene borde', () => {
        render(<Button>NotBorde</Button>)
        expect(screen.getByRole('button', { name: 'NotBorde' })).not.toHaveClass('border')
    })
    test('ejecuta la función onClick al hacer clic', async () => {
        const alHacerClic = vi.fn()
        const usuario = userEvent.setup()

        render(<Button onClick={alHacerClic}>Enviar</Button>)
        await usuario.click(screen.getByRole('button', { name: 'Enviar' }))

        expect(alHacerClic).toHaveBeenCalledTimes(1)
    })
})