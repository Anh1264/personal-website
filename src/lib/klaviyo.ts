"use server";

/**
 * Email capture via Klaviyo.
 *
 * Server action only — the private API key never reaches the client and stays
 * in .env.local (never committed, per .claude/rules/content-rules.md).
 * Env: KLAVIYO_API_KEY (private key), KLAVIYO_LIST_ID (target list).
 */

export interface SubscribeResult {
  ok: boolean;
  message: string;
}

const KLAVIYO_REVISION = "2024-10-15";

export async function subscribeEmail(email: string): Promise<SubscribeResult> {
  const trimmed = email.trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(trimmed)) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  const apiKey = process.env.KLAVIYO_API_KEY;
  const listId = process.env.KLAVIYO_LIST_ID;
  if (!apiKey || !listId) {
    // Not configured yet — fail loudly in dev, don't pretend it worked.
    return {
      ok: false,
      message: "Email capture isn't configured yet.",
    };
  }

  const res = await fetch(
    "https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs/",
    {
      method: "POST",
      headers: {
        Authorization: `Klaviyo-API-Key ${apiKey}`,
        revision: KLAVIYO_REVISION,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        data: {
          type: "profile-subscription-bulk-create-job",
          attributes: {
            profiles: {
              data: [
                {
                  type: "profile",
                  attributes: {
                    email: trimmed,
                    subscriptions: { email: { marketing: { consent: "SUBSCRIBED" } } },
                  },
                },
              ],
            },
          },
          relationships: { list: { data: { type: "list", id: listId } } },
        },
      }),
    },
  );

  if (!res.ok) {
    return { ok: false, message: "Something went wrong. Try again in a moment." };
  }
  return { ok: true, message: "You're on the list." };
}
