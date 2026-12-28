/**
 * Submit a volunteer application.
 *
 * There is no backend yet — this function always rejects with a user-facing
 * message. Replace the body once the endpoint is ready.
 *
 * @param {Object} _data  Form values (unused until backend exists)
 * @returns {Promise<never>}
 */
// eslint-disable-next-line no-unused-vars
export default async function submitApplication(data) {
  // TODO: wire to real backend endpoint
  // e.g. const res = await fetch('/api/volunteer', { method: 'POST', ... });
  throw new Error('Online applications are not open yet.');
}
