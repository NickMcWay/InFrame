# Firebase Circle invitation page

This standalone replacement is based on the currently deployed HTML at `https://inframe-944c6.web.app/join/`. It preserves the deployed `/join/<code>` path, ten-character invite codes, the iOS `inframe://join/` scheme and Android intent package `com.nielsweggeman.inframe`.

The public InFrame GitHub repository does not contain its Firebase Hosting configuration or mobile source code. To deploy, replace the equivalent invite HTML in the actual Firebase Hosting project, preserving its existing rewrite for `/join/**`. Do not deploy this entire public website to Firebase or overwrite its existing routing configuration. After deployment verify a real invite on an iPhone, an Android tester device, and a desktop browser. Verify opening with and without the app installed, copy code, and the beta request email.

Android currently links to the internal testing invitation. When Android goes public, replace `androidStore` with the production Play Store URL and remove the beta section. The email request deliberately does not include the private invite code.
