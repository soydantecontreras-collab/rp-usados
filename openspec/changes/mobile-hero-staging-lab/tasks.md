- [x] Inspect actual video, source controller, matching local/remote hashes and staging access.
- [x] Produce 720p48/30 GOP1/2/4; verify duration, frames, B frames, bytes, poster.
- [x] Build independent links and baseline/experimental controllers with telemetry.
- [x] Verify packaging, original assets and hostname guard; upload only staging_html/hero-lab.
- [x] Verify links/forward/reverse/presentation and collect available desktop results.
- [x] Deliver physical phone test links, limitations and measured table without choosing final variant.

Offline validation: build succeeded; 14 generated pages have one isolated entry, selected video and matching poster, preserved hero/stage/curve markup, noindex, original controller byte-identical to source. Encodes verified with FFprobe: 144/90 frames, exactly 3 seconds, zero B frames, requested keyframe spacing. Original mobile SHA256 remains B14BE0D456D881D698166E8A7A9889D9FE0F33A6127BCA61F884BDDA0B62D9B2. Prepared ZIP in Downloads: rp-hero-lab-staging-20261206.zip, SHA256 1CC4AAB4BA31340568179C317ECAF4E9059620D0FCE6226D876C7AF0E8DBDF01.

Deployment initially required user file selection after a native dialog targeting failure. User selected the ZIP; uploaded and extracted under staging_html. Verified live index at https://staging.rpusados.com/hero-lab/ with 14 links. Anonymous HEAD returns 401 and X-Robots-Tag noindex/nofollow/noarchive. No production files overwritten.

Desktop Chrome DevTools emulation (400x816, DPR2; spoofed Pixel user agent, NOT physical Android) verified original, original-RAF, 720p48 GOP2 RAF and 720p30 GOP1 RAF. Short common wheel protocol +230,+230,-260: 30/30/30/27 presentation callbacks; seek p95 1.5/1.6/1.5/1.4ms respectively. 30fps profile also completed native flow past black/curve to catalog. JSON export downloaded and parsed (32 callback samples after additional scroll). Network/cache-reuse pairs measured for original, 720p48 GOP2, 720p30 GOP1. No cold-CDN or GPU memory claims. Physical-device acceptance and final variant selection remain deliberately pending user testing; these are not certified by emulation.
