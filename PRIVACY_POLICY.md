# InFrame Privacy Policy

**Last updated:** December 27, 2026

## 1. Introduction
InFrame (the "App"), available for iPhone and Android, is a mobile photography experience created and operated by Wayman Design / 3D Light ("Wayman Design," "we," "us," or "our"). The App lets you capture a scene with the rear camera, take a selfie with the front camera, and automatically combine the two into a single composite image. You can use the camera without an account. Sign in to share privately in a group (Circles) or a two-person album (Friends). Both use the same account. This Privacy Policy explains how we handle personal data when you use InFrame.

Wayman Design / 3D Light is the data controller for the personal data processed through the App for users in the European Economic Area (EEA), the United Kingdom, and Switzerland.

**Controller:** Wayman Design, registered with the Dutch Chamber of Commerce (KvK) under number 72334290, Rademakersgilde 122, 3994 BW Houten, the Netherlands.

You can contact us at **3dlight.mail@gmail.com** with any privacy questions or to exercise your rights.

**Which version do you use?** The release with the Friends tab requires you to confirm you are at least 16 before continuing. Older releases may have a different age screen or none at all. The features below apply when available in your version.

This Privacy Policy applies to all users worldwide. Certain sections highlight additional rights that apply specifically to residents of the EEA/UK (under the GDPR/UK GDPR) and California (under the CCPA/CPRA).

## 2. Data We Collect and How We Use It
We strive to keep the data we handle to a minimum. The table below summarizes the data categories, the specific elements involved, why we process them, where they are stored, and the third parties that help us provide the App.

| Data Category | Data Elements | Source | Purpose of Processing | Stored on Device or Transmitted? | Third-Party Recipients & Processing Locations |
|---------------|---------------|--------|------------------------|----------------------------------|-----------------------------------------------|
| Scene Photos, Selfies & Composites | Photos you capture with the rear and front cameras, optional originals saved to the Photos app, generated composite images, timestamps | Device cameras and your photo library | Provide core functionality: capture, edit, preview, and export composite images you request | Stored locally on your device. You can send a copy through Friends or Circles as described below, or use other apps and backup services. | Google Firebase for in-app sharing. If you share externally, the recipient app or service becomes a separate controller |
| Optional Location Tags | Approximate or precise location metadata attached to a photo, associated place name | Device sensors (GPS, Wi-Fi) when you grant location permission | Let you organize and remember where a composite was created, display location captions | Stored locally with the photo. To turn a location into a place name, your phone sends the coordinates to the map service of its maker. Otherwise not transmitted unless you share the image | Apple Inc. (iPhone) or Google LLC (Android), to find the place name |
| App Preferences & Entitlements | In-app settings (e.g., whether to save originals), onboarding state, **your 16+ confirmation**, ad frequency counter, subscription/upgrade status | Your in-app selections and responses from Apple StoreKit or Google Play Billing | Remember your choices, determine whether to display ads, apply ad-free upgrades | Stored locally on your device. Not transmitted to our servers | None |
| Purchase & Subscription Records | Transaction identifiers, product identifiers, purchase date, subscription status, refunds | Apple StoreKit and App Store receipts, or Google Play Billing | Validate purchases, enable premium features, handle support requests, meet accounting and legal obligations | Stored on your device and within the systems of Apple or Google. May be temporarily processed by us when you contact support | Apple Inc. or Google LLC; payment details remain with them |
| **Circles account (optional)** | Account ID from Firebase Authentication, sign-in provider (Google or Apple), the email address of your Google account if you sign in with Google, display name you choose, public encryption key, time zone, platform (iOS/Android), push notification tokens, list of people you blocked | You, when you sign in to Circles with Google or Apple | Create and secure your account, show your name to members of your circles, deliver notifications outside your quiet hours, let you block people | Transmitted to and stored on Google Firebase servers | Google LLC (Firebase Authentication, Cloud Firestore, Cloud Messaging); Apple Inc. if you use Sign in with Apple. We do not ask Apple for your email address. With Google sign-in, Firebase Authentication keeps the email address with your account; we do not show it to anyone or use it for marketing |
| **Circles profile picture (optional)** | The picture you choose for yourself in Circles | You, when you set a picture | Show members of your circles who you are | The picture is **end-to-end encrypted** on your device before upload, so we cannot see it. The encrypted copy is stored on Firebase until you remove or replace the picture, leave the circle or delete your account. Members' phones may keep a copy | Google LLC (Cloud Firestore) |
| **Friends and Circles posts** | Photos, optional notes in Friends, album and member names, capture dates, places, companions, membership, author IDs, post times and download receipts | You and other members | Deliver posts to members and show shared memories | The app encrypts photos and notes end to end before upload. Members can read them and keep copies. Firebase processes delivery records, including IDs and timestamps. Older posts may include readable display names. | Google LLC (Firebase Storage and Cloud Firestore) |
| **Friend requests** | Sender and recipient account IDs, shared circle ID and sender’s public encryption key | A member of your circle | Notify the recipient and create a private album if accepted | Stored in Firebase. Only the two participants can read the request in the app. | Google LLC (Firestore and Cloud Messaging) |
| **Reactions and photo removal requests** | Reaction and account ID, or requester and author IDs, post reference, time and request status | You or another member | Show reactions to members and let someone privately ask the author to remove a photo | Stored in Firestore. Other members can see reactions. The requester and author can see the removal request. A request does not automatically delete a photo. | Google LLC (Cloud Firestore) |
| **Rough location for Circles (optional)** | City name, country code and a roughly 5 km area (geohash) | Device location, only if you turn on "Use my rough location" | Suggest weather and seasonal moments near you. Circle members only ever see a city name | Transmitted to and stored on Firebase until you turn it off or delete your account | Google LLC (Cloud Firestore); Apple Inc. (Apple Weather) receives the approximate area to look up the weather, without your name or account |
| **Place suggestions in Circles (optional, iPhone)** | Your location | Device location, only if you turn on place suggestions | Suggest a moment at a place you visit | Your phone asks Apple's map service for places near you. We do not receive your location | Apple Inc. (Apple Maps) |
| **Towns on the Circles map (optional)** | Place names that members added to photos in your circles | Place names in circles you belong to | Find where a town is, so the photos can be shown on a map in that circle | Your phone sends only the place name to a map service, once per place: Apple's on iPhone, and the one built into your phone on Android, usually Google's. The result is stored on your device | Apple Inc. (Apple Maps) on iPhone; usually Google LLC (Android's location services) on Android |
| **Content reports (optional)** | The post you report, its author, your account ID and the reason you give | You, when you report a post | Review abuse and enforce our Terms of Use | Stored on Firebase for one year | Google LLC (Cloud Firestore) |
| **Inviting friends (optional)** | If you invite: your account ID, personal invite code, how many friends joined, and the ad-free time you earned. If you were invited **and tap "Count me"**: the invite code, a one-time device check by Apple (DeviceCheck) or Google (Play Integrity), and a scrambled (hashed) value: from the device ID on Android, from a random number on iPhone | You, when you share your invite link, or when you agree to be counted for a friend | Give the person who invites time without ads, and make sure every phone counts only once | Transmitted to and stored on Firebase. We do not store who invited you and do not tell your friend who you are. Apple also remembers one yes/no value for your iPhone: whether it was counted | Google LLC (Cloud Functions, Cloud Firestore, Play Integrity); Apple Inc. (DeviceCheck) |
| Advertising Identifiers & Event Data (optional) | Advertising ID (on iPhone only with tracking permission), device information, IP address, app interaction events, ad impressions/clicks | Collected by the Google Mobile Ads SDK, only from people aged 16 or older and after the consent step | Deliver ads, limit frequency, measure performance, detect fraud, comply with Apple’s SKAdNetwork | Transmitted securely to Google’s AdMob servers. Not stored by Wayman Design | Google LLC and its affiliated advertising partners (may process data in the United States, EU/EEA, and other countries where Google has facilities) |
| **Install measurement for our Meta ads (optional)** | App install and first-open event, first completed photo, Premium purchase (amount and currency), device and app information, install referrer, IP address, and the advertising ID (IDFA only if you grant tracking permission) | Automatically collected by the Meta SDK, **only after you consent** in the in-app privacy choices | Measure whether our own ads on Facebook and Instagram lead to app installs, and improve those campaigns. Not used to show ads inside InFrame | Transmitted securely to Meta. Not stored by Wayman Design. If you do not consent, the Meta SDK stays off; on iOS Apple's SKAdNetwork may still report installs to Meta in aggregated, anonymous form | Meta Platforms Ireland Ltd. and Meta Platforms, Inc. (may process data in the United States and other countries) |
| **App Usage Analytics (Firebase Analytics, optional, iPhone)** | App interaction events (screen views, feature usage, session duration), a random identifier for the App on your device, device model, OS version, app version, approximate region | Collected by the Firebase Analytics SDK **only after you turn on "Share usage statistics"**, and never from people of 15 or younger | Understand how the App is used and improve it | Transmitted to Firebase. We only look at totals, but the data is linked to a random identifier, so it is not anonymous | Google LLC (United States, EU, and other countries) |
| Diagnostics & Error Logs (optional) | Crash reports, performance metrics, device model, OS version | Apple or Google, if you chose in your device settings to share them with app developers | Maintain and improve stability, investigate and resolve issues | Collected by Apple or Google. We see them in their developer tools | Apple Inc. and Google LLC (global infrastructure) |

We do **not** intentionally collect contact lists or account passwords. We do not sell your personal information. With your consent, we share limited app events and the advertising ID with Meta only to measure our own ad campaigns (see above).

## 3. Legal Bases for Processing (EEA/UK)
Where the GDPR or UK GDPR applies, we rely on the following legal bases:

| Data Category | Legal Basis |
|---------------|-------------|
| Scene Photos, Selfies & Composites | Performance of a contract (necessary to provide the requested features) |
| Optional Location Tags | Your consent, which you can withdraw at any time in the settings of your device or within the App |
| App Preferences & Entitlements | Performance of a contract. For the age group: our legitimate interest in asking for consent only from people who can give it |
| Purchase & Subscription Records | Performance of a contract and compliance with legal obligations (tax and accounting requirements) |
| Friends and Circles accounts, profiles, albums, posts, notes, reactions and requests you send | Performance of our contract with you to provide the sharing features you choose. |
| Incoming friend and removal requests | Our legitimate interests and those of members in connecting people who already share a circle and enabling private requests about unwanted photos. We limit access to the participants and you may object (section 7). |
| Rough location and place suggestions for Circles | Your consent, which you can withdraw at any time in the App |
| Finding towns for the Circles map | Performance of a contract (necessary to show the map in Circles) |
| Content reports | Our legitimate interests in keeping Circles safe |
| Inviting friends | Performance of a contract for the person who invites. Consent for the person who was invited: we only check your phone after you tap "Count me", and you can use InFrame fully without it |
| Advertising Identifiers & Event Data | Your consent, for personalized and for non-personalized ads. Both store or read information on your device |
| **Install measurement for our Meta ads** | Your consent, given in the in-app privacy choices; you can withdraw it at any time in Settings |
| **App Usage Analytics (Firebase Analytics)** | Your consent, which you can withdraw at any time in Settings > Privacy & ads |
| Diagnostics & Error Logs | Our legitimate interest in keeping the App stable. Apple or Google only pass them on if you allowed that in your device settings |

If we need to process your personal data for a new purpose, we will update this Privacy Policy and, where required, request your consent.

## 4. Use of Third Parties and International Transfers
We work with carefully selected service providers to support the App:

- **Apple Inc. (StoreKit, App Store, iCloud Photos, Apple Maps, Apple Weather, device services).** Handles purchases, finding places and towns on a map, weather for Circles, in-app entitlements, and optional photo syncing or backups you initiate. Apple may process your data in the United States or other regions where it operates.
- **Google LLC (Firebase Authentication, Cloud Firestore, Firebase Storage, Cloud Messaging, Google Sign-In).** Runs the optional Friends and Circles features: your account, circle data, encrypted photos and push notifications.
- **Google LLC (Google Play Billing, Android location services).** Handles purchases, place names and finding towns for the Circles map on Android.
- **Google LLC (Google Mobile Ads / AdMob).** Only for people aged 16 or older. Provides banner and interstitial advertising, fraud prevention, and aggregated performance metrics. Google stores and processes data on servers located worldwide.
- **Meta Platforms Ireland Ltd. (Meta SDK).** With your consent, measures whether our ads on Facebook and Instagram lead to installs. Meta acts under its own terms and may transfer data to the United States under the EU-U.S. Data Privacy Framework and Standard Contractual Clauses.
- **Google LLC (Firebase Analytics).** With your consent, collects usage statistics on iPhone so we can see how the App is used. The data is not used to identify or track individuals across other apps or websites.

When data leaves your home country, it may be processed in countries that do not provide the same level of data protection as your jurisdiction. Where the GDPR requires it, we rely on European Commission Standard Contractual Clauses, Apple’s and Google’s published Data Processing Agreements, and other safeguards to protect personal data transferred outside the EEA/UK.

We do not permit our processors to use your personal information for their own independent purposes, and we require them to safeguard your data consistent with this Privacy Policy and applicable law.

## 5. Cookies, SDKs, and Tracking Technologies
InFrame does not set cookies within the App. However, embedded SDKs may use similar technologies:

- **Firebase Analytics SDK** (iPhone) stays switched off until you turn on "Share usage statistics". It then records, for example, which screens are viewed and how long sessions last, linked to a random identifier. It is **not used for tracking** across other apps or for personalized advertising.
- **Google Mobile Ads SDK** may store identifiers on your device and use the advertising ID, on iPhone only with your tracking permission. In the EEA, the UK and Switzerland a consent form from Google comes first. It is not used for people of 15 or younger. This enables ad delivery, personalization (if you consent), and measurement.
- **Meta SDK** stays switched off until you consent. It then records a few events (install and first open, your first InFrame photo, a Premium purchase) and, on iOS only with tracking permission, the IDFA, so we can see which of our Meta ads lead to installs.
- **Apple App Tracking Transparency (ATT)** asks for your tracking permission, after the consent form and only if you did not refuse there. If you decline, Google AdMob is instructed to show non-personalized ads and restricts data use accordingly.
- You can reset or limit ad tracking by visiting **Settings > Privacy & Security > Tracking** on iOS, or enable Limit Ad Tracking. On Android, go to **Settings > Privacy > Ads** to reset or delete your advertising ID. You can also disable personalized ads within the App’s settings where available.

## 6. Data Retention
We retain data only as long as needed for the purposes described above:

- **Photos, composites, and optional location metadata** remain on your device until you delete them or uninstall the App. Items moved to the system Photos Trash follow Apple’s retention schedule (typically 30 days).
- **App preferences and entitlements** remain until you reset the App or delete it. If you reinstall the App on the same Apple ID, StoreKit may restore prior purchases.
- **Purchase and subscription records** are retained for the duration of your subscription or entitlement plus up to seven (7) years to meet accounting, audit, and legal requirements.
- **Advertising identifiers and event data** are retained by Google for the shorter of thirteen (13) months or the period required to fulfill the purposes described above, after which data is aggregated or deleted according to Google’s policies.
- **Install measurement data** is retained by Meta according to its own policies (see Meta's Privacy Policy); we only see aggregated campaign results.
- **Friends and Circles** use temporary delivery storage. Encrypted photo files are scheduled for deletion after delivery or after 14 days per upload. A resend creates another delivery copy. Scheduled cleanup can take additional time. Downloaded copies on members’ devices are separate. Fulfilled resend requests are scheduled for deletion after 30 days.
- **Posts and notes** can remain until the post or album is deleted. This includes encrypted notes and post metadata even after the delivery file expires. Reactions can remain until removed, the associated moment or album is deleted, or the reacting account is erased.
- **Friend requests** remain until accepted, deleted or either account is erased. **Photo removal requests**, including dismissed requests, can remain until the album or either account is deleted. Contact us if a request remains unresolved or you want to exercise your rights directly.
- **Your profile** remains until you delete your account.
- **Content reports** are deleted after one year.
- **Circles you joined or left**: we remember which circles you asked to join or left, and the names you used there, so we can remove your name when you delete your account. This is deleted with your account or with the circle.
- **Usage statistics** are kept by Google Firebase for at most 14 months.
- **Invite data**: your invite code, count and ad-free time are deleted with your account. The hashed value showing that a phone was counted is deleted after 30 days (iPhone) or two years (Android).
- **Diagnostics and error logs** provided by Apple or Google are stored for up to twenty-four (24) months, unless a shorter period is required by those services.

When data is no longer needed, it is deleted or anonymized.

## 7. Your Rights and Choices
### Rights for EEA/UK Users
If you are located in the EEA, Switzerland, or the UK, you have the right to:

- Request access to the personal data we hold about you.
- Request correction (rectification) of inaccurate or incomplete data.
- Request deletion (erasure) of your personal data.
- Request that we restrict the processing of your personal data.
- Object to processing carried out on the basis of legitimate interests or direct marketing.
- Request data portability in a commonly used, machine-readable format.
- Withdraw your consent at any time, without affecting the lawfulness of processing before withdrawal.

To exercise these rights, email **3dlight.mail@gmail.com** with your request and the country you reside in. We may need to verify your identity before responding. You also have the right to lodge a complaint with your local supervisory authority. For example, users in the Netherlands may contact the Dutch Data Protection Authority (Autoriteit Persoonsgegevens) at <https://autoriteitpersoonsgegevens.nl/>.

### Rights for California Residents
If you are a California resident, you have the right to:

- Know the categories and specific pieces of personal information we have collected about you.
- Request deletion of personal information, subject to certain exceptions (for example, when required to complete a transaction or comply with law).
- Correct inaccurate personal information.
- Opt out of the sale or sharing of personal information for cross-context behavioral advertising (we do not sell or share personal information in this way).
- Limit the use and disclosure of sensitive personal information (we only process sensitive data, such as precise location, with your consent and to provide the requested service).
- Not receive discriminatory treatment for exercising your privacy rights.

To submit a request, email **3dlight.mail@gmail.com** and indicate you are a California resident. If you submit a deletion request, you can also delete local data directly by removing it within the App or uninstalling the App. We will verify your identity using information associated with your Apple ID or recent App activity. Authorized agents may submit requests on your behalf when accompanied by written authorization.

### Other Choices Available to All Users
- **Permissions:** You can change camera, microphone, photo library, or location permissions at any time in **Settings > Privacy & Security** on iPhone or **Settings > Apps > InFrame > Permissions** on Android. Some features will be unavailable without these permissions.
- **Ad Preferences:** Use Settings > Privacy & ads in the App, or the tracking controls of your device, to change your choices. If you refuse consent, ads are limited or not shown.
- **Data Deletion:** Delete photos and composites within the App or your gallery, or uninstall the App to remove local data.
- **Account deletion** covers both Friends and Circles. Open Circles, tap the account icon and choose **Delete account**, or email us. We remove your profile, rough location, hosted albums, pending requests and reactions. In albums hosted by others, post records may retain a technical account ID and encrypted content. We replace the stored author label with “Former member” where present. Other members may still have copies. See [how to delete your account](delete-account.html).

## 8. Age requirement

InFrame is for people aged 16 and over. The app saves your confirmation on your device. It does not ask for your birth date or identity documents. Confirming your age does not grant permission for advertising, tracking or analytics.

If you are under 16, do not confirm or continue. If you already have an account, you or your parent or guardian can contact **3dlight.mail@gmail.com** for help with access or deletion without passing the age screen.

## 9. Security Measures
We implement technical and organizational measures to protect personal data:

- All network communications with Apple and Google services occur over encrypted channels (HTTPS/TLS).
- Photos and preferences are stored in the private storage of the App or in your photo library, benefiting from Apple’s device-level encryption and biometric protections when enabled.
- Access to any personal data handled off-device (such as purchase confirmations or aggregated diagnostics) is restricted to authorized personnel who require it for their role.
- We maintain procedures to assess and respond to potential data incidents. If a data breach occurs that is likely to result in a risk to your rights and freedoms, we will notify affected users and relevant authorities as required by law.

## 10. Automated Decision-Making and Profiling
We do not use automated decision-making or profiling that produces legal or similarly significant effects on you. Advertising placements provided by Google rely on your consent and standard ad-serving logic, not solely automated decisions made by Wayman Design.

## 11. Mandatory vs. Optional Data
Certain data is necessary to use core App features:

- **Mandatory:** In the release with Friends, you must confirm you are at least 16. Camera access is required to capture scene and selfie photos. Saving composites requires access to your photo library. Basic device information may be processed to ensure the App functions properly and to prevent fraud.
- **Optional:** Location tagging, personalized ads, diagnostics sharing, and purchasing the ad-free upgrade are optional. If you decline optional permissions, certain features (such as location captions or personalized ads) will not be available, but the core photo experience will remain usable.

## 12. Changes to This Policy
We may update this Privacy Policy as the App evolves or to comply with new legal requirements. When we make material changes, we will:

1. Update the "Last updated" date at the top of this document; and
2. Provide notice within the App (for example, through an in-app message or TestFlight release notes) or via the App Store listing before the changes take effect when required.

Where a change requires consent, we will ask for it separately.

## 13. Contact Us
If you have questions, concerns, or feedback about this Privacy Policy, please contact us:

**Wayman Design / 3D Light**  
Email: **3dlight.mail@gmail.com**  

We will respond to your request as soon as reasonably possible and within the time frames required by applicable law.
