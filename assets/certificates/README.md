# Certificate Files Directory

Store your original certificate files (PDF, PNG, or JPG) inside this folder.

To enable the **"View Certificate"** or **"Verify Credential"** buttons on any card:

1. Add the genuine certificate file to `assets/certificates/` (e.g., `databricks-ai-agents.pdf`).
2. Open `certifications-data.js` at the project root.
3. Update the matching certification entry:
   - Set `certificateUrl: 'assets/certificates/your-file.pdf'`
   - Set `verificationUrl: 'https://genuine-verification-url'` (only when you have the real URL)

Buttons appear automatically only when their corresponding URL is set.
