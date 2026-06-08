# Guide PDF

Drop the field-guide PDF here as:

    slow-intelligence-field-guide.pdf

The Cloudflare Worker (`worker/index.js`) returns this path
(`/guide/slow-intelligence-field-guide.pdf`) on a successful signup, and the
guide form hands it to the subscriber. Until the file exists the download link
404s gracefully.
