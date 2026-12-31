# Career Community and Voice Rooms

[Back to ER diagrams](README.md)

This is a proposed design for the later voice release. It covers room discovery, joining, and authorized host controls.

```mermaid
erDiagram
    User ||..o{ VoiceRoom : hosts
    User ||..o{ RoomMembership : joins
    VoiceRoom ||..o{ RoomMembership : contains

    VoiceRoom {
        uuid id PK
        uuid hostUserId FK
        string title
        string providerRoomKey UK
        enum status
        datetime createdAt
        datetime closedAt "optional"
    }
    RoomMembership {
        uuid id PK
        uuid roomId FK
        uuid userId FK
    }
```

- Each room has one host. Keep host ownership on the room so a disconnected host remains the owner. The backend checks that ownership before muting or removing a participant or closing the room. LiveKit enforces the corresponding room actions.
- Membership illustrates the many-to-many relationship between users and rooms. Persist membership only if Compass needs durable join or access state. If persisted, use a unique `(roomId, userId)` pair. Participant presence, count, and microphone state come from the real-time voice service. Use an opaque room-scoped participant identity for provider grants and host actions. For the first voice release, removal disconnects the participant. A fresh join follows normal access rules, including the requirement that the room is open.
- Account deletion needs a rule for rooms owned by the departing user and their provider-side state. The planned voice scope includes host controls. Audio recordings and a user-reporting or manual moderation workflow are outside this model.

**Verify during implementation.** Check that a participant cannot use host actions, that removal or closure reaches LiveKit, and that the room view recovers after reconnecting. If provider events update stored records, verify duplicate events leave room state consistent.
