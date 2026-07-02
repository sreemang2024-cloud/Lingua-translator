import { v4 as uuidv4 } from 'uuid';

const COOKIE_NAME = 'lingua_guest_id';
const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000;

/**
 * Ensures every request — authenticated or not — has a stable identity
 * to scope translations/favorites to. Real users will later replace
 * this with req.user.id; guests keep working via the cookie.
 */
export function guestIdentity(req, res, next) {
  let guestId = req.cookies?.[COOKIE_NAME];

  if (!guestId) {
    guestId = uuidv4();
    res.cookie(COOKIE_NAME, guestId, {
      maxAge: ONE_YEAR_MS,
      httpOnly: true,
      sameSite: 'lax',
    });
  }

  req.guestId = guestId;
  req.userId = null; // populated by real auth middleware once accounts are wired in
  next();
}
