// Dibuja los componentes de verdad (Habilidades y Proyectos) con el idioma y el
// filtro que se pidan. Correr: node --test pruebas/filtro-proyectos.test.mjs
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { createRequire, registerHooks } from "node:module"
import { test } from "node:test"
import { fileURLToPath, pathToFileURL } from "node:url"

const ts = createRequire(import.meta.url)("typescript")
const RAIZ = new URL("../", import.meta.url)

// El estado que en el navegador guarda app/providers.tsx
const PROVIDERS = `
export const useLanguage = () => ({ language: globalThis.estado.language })
export const useProfile = () => ({ profile: "dev" })
export const useSkillFilter = () => ({ skillFilter: globalThis.estado.skillFilter, setSkillFilter() {} })
`

registerHooks({
  resolve(pedido, contexto, siguiente) {
    if (pedido === "@/app/providers") {
      return { url: "data:text/javascript," + encodeURIComponent(PROVIDERS), shortCircuit: true }
    }
    const local = pedido.startsWith("@/") || (pedido.startsWith(".") && contexto.parentURL?.startsWith(RAIZ.href) && !contexto.parentURL.includes("/node_modules/"))
    if (local) {
      const base = pedido.startsWith("@/") ? new URL(pedido.slice(2), RAIZ) : new URL(pedido, contexto.parentURL)
      for (const fin of ["", ".ts", ".tsx"]) {
        const url = pathToFileURL(fileURLToPath(base) + fin)
        if (/\.tsx?$/.test(url.pathname) && existsSync(url)) return { url: url.href, shortCircuit: true }
      }
    }
    return siguiente(pedido, contexto)
  },
  load(url, contexto, siguiente) {
    if (!/\.tsx?$/.test(url) || url.includes("/node_modules/")) return siguiente(url, contexto)
    const { outputText } = ts.transpileModule(readFileSync(new URL(url), "utf8"), {
      fileName: fileURLToPath(url),
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
    })
    return { format: "module", source: outputText, shortCircuit: true }
  },
})

const { createElement } = await import("react")
const { renderToStaticMarkup } = await import("react-dom/server")
const { Projects } = await import("@/components/projects")
const { Skills } = await import("@/components/skills")

function dibujar(componente, language, skillFilter = "All") {
  globalThis.estado = { language, skillFilter }
  return renderToStaticMarkup(createElement(componente))
}
const titulos = (html) => [...html.matchAll(/<h3[^>]*>(.*?)<\/h3>/g)].map((m) => m[1])
const botones = (language) => [...dibujar(Skills, language).matchAll(/aria-label="([^"]+) — /g)].map((m) => m[1])

const AGENTES = { es: ["Agentes de IA", "Agentes de IA para un equipo de desarrollo"], en: ["AI agents", "AI agents for a development team"] }

for (const [language, [boton, proyecto]] of Object.entries(AGENTES)) {
  test(`tocar «${boton}» muestra el proyecto de agentes (${language})`, () => {
    assert.ok(botones(language).includes(boton))
    assert.deepEqual(titulos(dibujar(Projects, language, boton)), [proyecto])
  })
}

for (const [antes, despues] of [["es", "en"], ["en", "es"]]) {
  test(`el filtro de agentes sigue al cambiar de ${antes} a ${despues}`, () => {
    const html = dibujar(Projects, despues, AGENTES[antes][0])
    assert.deepEqual(titulos(html), [AGENTES[despues][1]])
    assert.match(html, new RegExp(`<span class="text-primary">${AGENTES[despues][0]}</span>`))
  })
}

test("las demás tecnologías filtran igual que antes", () => {
  assert.equal(titulos(dibujar(Projects, "es", "All")).length, 5)
  assert.equal(titulos(dibujar(Projects, "en", "Node.js")).length, 1)
  assert.equal(titulos(dibujar(Projects, "es", "TypeScript")).length, 2)
  assert.equal(titulos(dibujar(Projects, "en", "Git")).length, 0)
})
