import { useEffect, useRef, useState } from 'react';
import { applyEvent, isTerminal, newTurnState } from '../utils/turns.js';

// Detail events for every turn of a conversation, for the Activity panel. A turn that streamed in this tab already
// has its details; a finished turn loaded from history does not, so its stream is replayed once (the server sends
// every visible event of a finished run and then turn.completed). Up to `concurrency` replays run at a time, newest
// turn first. Nothing loads until `enabled` is true, and everything is dropped when the conversation changes.
export default function useActivity(client, conversationId, turns, enabled, concurrency = 3) {
  const [loaded, setLoaded] = useState({});
  const started = useRef(new Set());
  const controllers = useRef([]);

  useEffect(() => {
    setLoaded({});
    started.current = new Set();
    return () => {
      for (const c of controllers.current) c.abort();
      controllers.current = [];
    };
  }, [conversationId]);

  useEffect(() => {
    if (!enabled || !conversationId) return;
    const pending = [...turns]
      .reverse()
      .filter((t) => t.runId && isTerminal(t.status) && !(t.details && t.details.length) && !started.current.has(t.runId));
    if (!pending.length) return;
    let active = 0;
    const next = () => {
      while (active < concurrency && pending.length) {
        const turn = pending.shift();
        started.current.add(turn.runId);
        active += 1;
        const controller = new AbortController();
        controllers.current.push(controller);
        setLoaded((m) => ({ ...m, [turn.runId]: { loading: true, error: null, details: [] } }));
        let state = newTurnState({});
        client
          .streamTurn(
            conversationId,
            turn.runId,
            (msg) => {
              if (msg.event === 'turn.event') state = applyEvent(state, msg.data);
            },
            { signal: controller.signal, maxReconnects: 2 }
          )
          .then(() => setLoaded((m) => ({ ...m, [turn.runId]: { loading: false, error: null, details: state.details } })))
          .catch((err) => {
            if (controller.signal.aborted) return;
            setLoaded((m) => ({ ...m, [turn.runId]: { loading: false, error: err, details: state.details } }));
          })
          .finally(() => {
            active -= 1;
            controllers.current = controllers.current.filter((c) => c !== controller);
            next();
          });
      }
    };
    next();
  }, [client, conversationId, turns, enabled, concurrency]);

  return turns.map((t) => {
    const own = t.details && t.details.length ? t.details : null;
    const fetched = loaded[t.runId];
    return { turn: t, details: own || (fetched ? fetched.details : []), loading: !own && (!!(fetched && fetched.loading) || (enabled && isTerminal(t.status) && !fetched)), error: fetched ? fetched.error : null };
  });
}
