// Throwaway login for testing Studio in a production build without an OAuth app.
// Disabled unless NUXT_DEV_LOGIN=true, so it cannot be used on a real deployment by accident.
export default defineEventHandler(async (event) => {
  if (process.env.NUXT_DEV_LOGIN !== 'true') {
    throw createError({ statusCode: 404, message: 'Not found' })
  }

  await setStudioUserSession(event, {
    name: 'Repro User',
    email: 'repro@example.com'
  })

  return sendRedirect(event, String(getQuery(event).redirect || '/freeze'))
})
