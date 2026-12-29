// Shared by the prerendered home page and the server route. Only the boolean
// reaches the browser. A partial Turnstile configuration must never bypass it.
export function canSendMail() {
  return Boolean(
    process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID &&
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID &&
    process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY &&
    process.env.EMAILJS_PRIVATE_KEY &&
    Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) === Boolean(process.env.TURNSTILE_SECRET_KEY)
  );
}
