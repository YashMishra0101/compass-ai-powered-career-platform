# Career Community and Voice Rooms

[Feature designs](README.md) · [OpenAPI contract](../api/voice-rooms.openapi.json) · [Voice Community ER diagram](../erd/voice-community.md)

**Status.** Later-release proposal. Authenticated users discover and join audio rooms. Each room has one host who can mute or remove participants and close the room.

## Data model and media boundary

| Record or signal | Role and constraints |
| --- | --- |
| **VoiceRoom** | Stores host, title, a unique LiveKit room key, and lifecycle state. A host who disconnects remains the recorded owner. |
| **RoomMembership** | Optional persistence if Compass needs durable access or moderation state. Review whether it is needed. If used, enforce a unique room/user pair. |
| **LiveKit presence** | Participant list, count, and microphone state come from the real-time provider. The browser consumes these signals through the LiveKit client. |
| **Join grant** | The backend issues short-lived, room-scoped credentials to an authenticated user whose access is allowed. API secrets and moderation grants stay on the server. |

## Request and room flow

1. **Create and discover.** Record the creator as the host. Make the room discoverable only after it is ready to join. Use an idempotency key and a stable room identity so a retry can recover from a temporary failure between the database and LiveKit. Authenticate access to the room directory.
2. **Join and leave.** Validate the session and room status before granting access to LiveKit. Derive the participant identity from the authenticated user and give clients only the audio permissions they need. Users leave and control their own microphone through the client. [LiveKit tokens and grants](https://docs.livekit.io/frontends/reference/tokens-grants/)
3. **Mute and remove.** Check host ownership on every request and verify that the participant belongs to that room before calling LiveKit. A host can mute or disconnect another participant. A mute request must never start someone else's microphone. Decide the rejoin policy and verify how existing grants behave after removal. [LiveKit participant management](https://docs.livekit.io/intro/basics/rooms-participants-tracks/participants/)
4. **Close.** Persist the transition to closing and stop issuing new grants before requesting provider closure. Mark the room closed once provider cleanup succeeds. Make closure retryable and reconcile rooms left in closing state. Decide which durable mechanism drives retries before implementation.

The initial moderation scope is host controls. Audio recording, participant reporting, and manual moderation workflows are outside the planned release.

## Verification and open decisions

| Check | Expected behavior |
| --- | --- |
| **Permissions** | An authenticated participant can join and control their own audio. Only the persisted host can mute another participant, remove them, or close their room. |
| **Disconnect and reconnect** | Presence recovers after a dropped connection without changing host ownership. |
| **Lifecycle** | Closing prevents new grants. Repeated closure does not reopen the room, and provider failures can be retried. |
| **Removal and deletion** | Verify the agreed rejoin policy against actual LiveKit behavior. Decide how an account deletion closes rooms owned by the departing host. |

Before implementation, confirm room and participant limits, token lifetime, membership persistence, provider provisioning and closing retries, rejoin rules, and whether account deletion uses the same closure process. Add verified provider events only if stored room state needs them.
