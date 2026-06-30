const defaultTarget = 'metamask://dapp/https://app.uniswap.org'

export default function handler(request, response) {
  const url = new URL(request.url, `https://${request.headers.host || 'localhost'}`)
  const target = url.searchParams.get('target') || defaultTarget

  response.setHeader('Location', target)
  response.status(302).send(`Redirecting to ${target}`)
}
