const { onDocumentCreated } = require('firebase-functions/v2/firestore')
const { defineSecret } = require('firebase-functions/params')
const { initializeApp } = require('firebase-admin/app')
const { getFirestore } = require('firebase-admin/firestore')

initializeApp()

const RESEND_API_KEY = defineSecret('RESEND_API_KEY')

// Change this to your verified Resend sending address once you set up a domain.
// Resend's shared test domain (onboarding@resend.dev) only delivers to your
// own Resend account email until you verify a real domain.
const FROM_ADDRESS = 'Project Antho <onboarding@resend.dev>'

exports.onAnnouncementCreated = onDocumentCreated(
  {
    document: 'announcements/{announcementId}',
    secrets: [RESEND_API_KEY],
  },
  async (event) => {
    const announcement = event.data.data()
    const db = getFirestore()

    // Get every subscribed user's email
    const usersSnap = await db
      .collection('users')
      .where('subscribedToEmails', '==', true)
      .get()

    const recipients = usersSnap.docs
      .map((doc) => doc.data().email)
      .filter(Boolean)

    if (recipients.length === 0) {
      console.log('No subscribers to email.')
      return
    }

    const subject = `New Announcement: ${announcement.title}`
    const html = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #aa3bff;">${announcement.title}</h2>
        <p style="white-space: pre-wrap; color: #333;">${announcement.body}</p>
        <p style="color: #888; font-size: 13px; margin-top: 24px;">
          You're receiving this because you subscribed to Project Antho announcements.
        </p>
      </div>
    `

    // Resend's API accepts an array of "to" addresses in one call for small
    // recipient lists. For larger lists you'd batch this instead.
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY.value()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM_ADDRESS,
        to: recipients,
        subject,
        html,
      }),
    })

    if (!response.ok) {
      const errText = await response.text()
      console.error('Resend API error:', errText)
      throw new Error('Failed to send announcement emails')
    }

    console.log(`Sent announcement email to ${recipients.length} subscriber(s).`)
  }
)