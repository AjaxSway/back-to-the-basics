/** A provider HTTP success is not proof that it accepted the submission.
 * @param {Response} response
 * @returns {Promise<boolean>}
 */
export async function formsubmitAccepted(response) {
  if (!response.ok) return false;
  try {
    const data = await response.json();
    return data?.success === true || data?.success === "true";
  } catch {
    return false;
  }
}
