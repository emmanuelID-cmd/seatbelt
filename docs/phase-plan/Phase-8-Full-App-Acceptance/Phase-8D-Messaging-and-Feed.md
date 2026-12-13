# Phase 8D — Messaging and Feed

Status: Planned

Test posts, the feed in both views, messages and offers between the two test
accounts.

## Checklist

- [ ] The Test Driver posts a Driver ride.
- [ ] The Test Rider, in the Rider view, sees the post in the feed and sends
      the first message.
- [ ] The Test Driver replies.
- [ ] The Test Driver, in the Driver view, sends an offer of $X.
- [ ] The Test Rider taps **Counteroffer** and sends the pre-filled "Could you
      do $" message.
- [ ] The Test Driver sends a new offer of $Y.

## Acceptance criteria

- The Driver post shows in the Rider feed. The Driver feed shows Rider posts
  only.
- Each message appears for the other account within about 15 seconds, the
  page's refresh interval.
- Only one offer is pending at a time: the $X offer shows as replaced when
  $Y is sent.
- The Rider cannot send an offer, and the Driver cannot accept one.

## Boundaries

- A formal Rider counteroffer and instant messages are out of scope.
