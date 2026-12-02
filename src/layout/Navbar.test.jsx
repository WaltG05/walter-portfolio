import { describe, expect, test } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Navbar } from "@/layout/Navbar"
describe('Navbar', () => {
    test.each([
        ['Sobre Mí', '#about'],
        ['Proyectos', '#projects'],
        ['Stack', '#stack'],
        ['Contacto', '#contact'],
    ])('el enlace "%s" apunta a %s', (nombre, destino) => {
        render(<Navbar />)
        expect(screen.getByRole('link', { name: nombre })).toHaveAttribute('href', destino)
    })

    test('el menú móvil se abre y se cierra', async() => {
        const usuario = userEvent.setup()
        render(<Navbar />)

        const boton = screen.getByRole('button', { name: /menú de navegación/i })

        expect(boton).toHaveAttribute('aria-expanded', 'false')
        expect(screen.getAllByRole('link', { name: 'Sobre Mí' })).toHaveLength(1)

        await usuario.click(boton)
        expect(boton).toHaveAttribute('aria-expanded', 'true')
        expect(screen.getAllByRole('link', { name: 'Sobre Mí' })).toHaveLength(2)

        await usuario.click(boton)
        expect(boton).toHaveAttribute('aria-expanded', 'false')
        expect(screen.getAllByRole('link', { name: 'Sobre Mí' })).toHaveLength(1)
    })


    test('el menú móvil se cierra al tocar un enlace', async() => {
        const usuario = userEvent.setup()
        render(<Navbar />)

        const boton = screen.getByRole('button', { name: /menú de navegación/i })

        await usuario.click(boton)
        const [, enlaceMovil] = screen.getAllByRole('link', { name: 'Proyectos' })
        await usuario.click(enlaceMovil)

        expect(boton).toHaveAttribute('aria-expanded', 'false')
        expect(screen.getAllByRole('link', { name: 'Proyectos' })).toHaveLength(1)
    })
})