import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

/* eslint-disable react-refresh/only-export-components */
export { ROUTES, headMarkup, sitemapXml } from './seo/seo.js'

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  )
}
