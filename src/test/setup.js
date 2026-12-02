import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";
import '@testing-library/jest-dom/vitest'

//Limpia el DOM entre pruebas para que no se contaminen entre sí.
afterEach(() => {
    cleanup()
})