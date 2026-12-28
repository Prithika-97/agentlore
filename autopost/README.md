# autopost

One video a day. Nothing is posted without a tap on Approve.

| IST | what | where |
|---|---|---|
| 03:30 | make the video, push it to the `outbox` branch | Claude scheduled task, `make.md` |
| on push | send it to Telegram with Approve and Skip | GitHub Actions, `telegram.yml` |
| 18:40 | post the approved video at 19:00 | Claude scheduled task, `publish.md` |

Approve and Skip are keyboard buttons that send a message. Telegram keeps a message for 24 hours, but drops an inline button
tap after 150 seconds. The bot can take hours to answer.

No answer means no post. Replying to a video with text puts it on hold and asks for a new version.

## Setup

1. In Telegram, open @BotFather, send `/newbot`, copy the token.
2. Repo Settings > Secrets and variables > Actions > New repository secret: `TELEGRAM_BOT_TOKEN`.
3. Send `/start` to the new bot, then run the `telegram` workflow from the Actions tab. The bot replies with your chat ID.
4. Save that as the secret `TELEGRAM_CHAT_ID`.
5. Connect YouTube and Instagram in vidIQ. Instagram has to be a professional account.

## Files

- `bridge.py` Telegram, runs only in Actions
- `outbox.py` pull and push the `outbox` branch
- `check.py` last check before a video is sent
- `post.py` refuses to post anything she didn't approve
- `collage/` the video engine, see its `SKILL.md`

Tests: `python -m unittest autopost/test_autopost.py`
