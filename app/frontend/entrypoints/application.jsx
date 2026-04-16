import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'

const pages = import.meta.glob('../pages/*.jsx', { eager: true })

// inertia_rails v3.21 outputs <div id="app" data-page="...">, but
// @inertiajs/core v3 expects <script data-page="app" type="application/json">.
// Bridge the gap by reading the page data from the div ourselves.
const el = document.getElementById('app')
const initialPage = JSON.parse(el.dataset.page)

createInertiaApp({
  id: 'app',
  page: initialPage,
  resolve: (name) => {
    const page = pages[`../pages/${name}.jsx`]
    if (!page) throw new Error(`Missing page: ${name}`)
    return page
  },
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />)
  },
})
