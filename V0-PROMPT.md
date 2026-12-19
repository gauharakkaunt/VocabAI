# Vercel v0 — prompt for extending VocabAI

Extend the supplied VocabAI Grade 5 project without changing its original pastel purple and clay-illustration visual identity. Keep all nine curriculum units exactly in order: Home and Away, Living Things, Values, The World of Work, Creativity, Reading for Pleasure, Fantasy World, Sports, Holidays. Keep mobile-first navigation and the responsive learning dashboard.

Preserve the authored vocabulary bank (144 words; Russian and Kazakh translations, example sentences), tier-based difficulty, flashcards, meaning match, gap-fill, word builder, mixed test, smart revision, saved words, and anonymous pre/post-test CSV export. Do not replace working interactions with static placeholders. Keep local practice functional without an AI API.

For a supervised school pilot, preserve the server-side AI integration and never expose credentials in the client. Use only the approved curriculum words to generate short, age-appropriate exercises, and clearly distinguish generated AI from built-in template practice. Do not collect names, contact information, or voice recordings by default. If adding an account-based teacher dashboard in a later version, use anonymized classroom IDs, consent/permissions, access control, and a database with strict row-level security.

Deploy on Vercel and keep the project runnable without external services until the authorized teacher enables the optional live AI route.
