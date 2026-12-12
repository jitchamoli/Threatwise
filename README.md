# Threatwise

Threatwise teaches everyday cybersecurity and privacy through four short, untimed browser games. Choose a game from the home screen.

## Play Inbox Investigator

Work through fourteen fictional workplace emails. Cases cover unfamiliar senders, legitimate typos, lookalike domains, QR phishing, Apple Gift Card requests, fake renewal callbacks, suspicious app permissions, and payroll changes.

Inspect sender details and simulated links, attachments, QR destinations, or permission prompts, then choose whether to **Proceed**, **Verify separately**, or **Report**. After each decision, the game explains the best response and highlights the clue that mattered.

At the end, review your score and retry any missed cases. Your best score is saved in the browser you played in.

## Play Safe to Share?

Work through five everyday situations involving a puppy photo, a boarding pass, a group chat screenshot, live location, and a park photo. Check who will see the post, then choose **Share as is**, **Hide a detail**, or **Keep private**.

Tap a highlighted detail to conceal it. After deciding, see what your audience would have received and why another choice might work better. Retry any round as you play or from the results screen.

## Play Where’s My Phone?

Work through five decisions after leaving your phone at a café. Practise looking for the phone, deciding when to lock or erase it, and protecting your phone number and accounts. See how an early erase changes the recovery scene, or replay any decision from the results screen.

For real devices, use the official [lost iPhone guide](https://support.apple.com/en-us/101593) or [lost Android guide](https://support.google.com/accounts/answer/6160491?hl=en).

## Play Pause the Call

Practise spotting vishing, or phishing over the phone, in five calls about banking, tech support, a family emergency, a refund, and a legitimate pickup notice. Read the transcript or use **Read aloud** if your browser supports it. Ask a question, continue the call, or hang up and check independently. Review the feedback and replay any call.

In the family-emergency call, the voice sounds familiar. A private code word agreed on in advance adds a check. Use a saved number to confirm the story before sending money. [FTC guidance on voice-cloned emergency calls](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes) · [FBI guidance on family code words](https://www.fbi.gov/investigate/cyber/alerts/2025/senior-us-officials-continue-to-be-impersonated-in-malicious-messaging-campaign)

## Run locally

Use Node.js 24 and npm.

```sh
git clone git@github.com:jitchamoli/Threatwise.git
cd Threatwise
npm ci
npm run dev
```

Open the local URL printed by Vite. The app is built with React, TypeScript, and Vite and runs entirely in the browser.

## Build and test

Run `npm test` to check scenario data, saved inbox scores, sharing outcomes, the phone story’s alternate recovery scene, and call feedback. Run `npm run build` to generate the production site in `dist/`.

The game content lives in [`src/scenarios.ts`](src/scenarios.ts), [`src/sharing/rounds.ts`](src/sharing/rounds.ts), [`src/phone/scenes.ts`](src/phone/scenes.ts), and [`src/calls/scenarios.ts`](src/calls/scenarios.ts).

## License

[GNU General Public License v3.0](LICENSE).

## Run locally with Docker

Start Docker Desktop or Docker Engine. Run this command from the cloned Threatwise folder in a macOS, Linux, or WSL terminal.

```sh
docker run --rm -it --init \
  --publish 127.0.0.1:5173:5173 \
  --mount "type=bind,source=$PWD,target=/source,readonly" \
  --workdir /app node:24-bookworm \
  sh -c 'cp -R /source/package.json /source/package-lock.json /source/index.html /source/tsconfig.json /source/src /source/public . &&
    npm ci &&
    exec npm run dev -- --host 0.0.0.0 --port 5173 --strictPort'
```

Open [http://localhost:5173](http://localhost:5173) and select **Pause the Call** or another game. Press **Ctrl+C** to stop the container. The first run downloads the Node image and project dependencies into Docker.
