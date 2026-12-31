# SPARK account security

## Hosted Auth settings

For new or changed passwords set the minimum length to 12 and require lowercase and uppercase letters, a digit and a symbol. Enable Secure password change and Secure email change. Keep email codes at eight digits and TOTP enrolment and verification enabled. Email delivery needs a working SMTP configuration. Supabase applies its own rate limits. The form cooldowns help users avoid accidental duplicate sends.

The Pwned Passwords range check runs in the browser before new passwords are submitted. Direct calls to hosted Auth still bypass this specific check on Free. Do not log a password, email code, authenticator setup key or CAPTCHA token.

## Two-step verification

Use Account security in the signed-in navigation. Verify a second device before removing the original if replacing a phone. Losing every device requires assisted recovery with independent identity verification.

The private pre-request function checks Data API calls, including RPCs. Restrictive policies also cover Storage objects and the current public Realtime tables. Add the same policy when publishing another table. For new Edge Functions, perform authorization using the caller's session before using a privileged client. Do not rely on the UI gate alone.

Run `supabase/ops/verify_optional_mfa.sql` as a single transaction in the SQL editor. It rolls back the temporary account and factor. Check public subject access and sign-in with and without an enrolled device after changes.

## Cloudflare Turnstile

1. Create a managed widget for the site's exact hostname in Cloudflare. Use the public site key for SPARK. Put the private key only in Supabase Auth under Attack Protection.
2. Set the GitHub Actions variable `REACT_APP_TURNSTILE_SITE_KEY` and deploy Pages. Test the widget on the published hostname before turning on server enforcement.
3. Select Turnstile in Supabase and enable CAPTCHA. Verify sign-in, sign-up, resend and recovery with a designated test account. Never test by emailing a student.
4. For rollback, disable CAPTCHA enforcement in Supabase first, then remove the site key and rebuild Pages. Clients cached from before activation may need to reload.
