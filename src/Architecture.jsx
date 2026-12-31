import { useState } from 'react';
import * as motion from 'framer-motion/m';
import { useReducedMotion } from 'framer-motion';

const flows = {
  undo: [
    ['Browser SDK', 'Booking requests', 'The console starts a trip across three simulated providers. Each reservation gets a stable request ID.'],
    ['Providers', 'Partial failure', 'The hotel confirms and the museum declines. The shuttle times out, so the browser cannot yet tell whether the booking exists.'],
    ['Status lookup', 'Shuttle confirmed', 'The SDK checks the original request ID. The shuttle provider finds the reservation. A retry with that ID would return the same booking.'],
    ['Recovery console', 'Cancellation review', 'The console offers a simulated $276 refund for the confirmed bookings. The traveller can review the receipt before deciding whether to cancel.'],
  ],
  queue: [
    ['Customer + staff', 'Two arrivals', 'An online customer books as a staff member adds a walk-in. Both requests target the same service session. Only the online booking requires an account.'],
    ['PostgreSQL', 'Session lock', 'The first transaction locks the session row while it allocates a token. The other request waits until the lock is released.'],
    ['Token counter', 'Separate tokens', 'In the production check, the online booking received token 1 and the walk-in received token 2. The shared counter keeps the numbers distinct.'],
    ['Supabase Realtime', 'Queue advances', 'Staff call token 1 and then token 2. Realtime updates keep the customer tracking screen and staff workspace in sync.'],
  ],
  sanskrit: [
    ['Episode dataset', 'Select a task', 'An episode supplies a passage and a question. For example, the agent must decide which meaning of agni fits the surrounding words.'],
    ['OpenEnv', 'Observation', 'The environment presents the passage and answer options. The surrounding reference to the three humours gives the agent a clue about the domain.'],
    ['Agent', 'Choose a meaning', 'In this Ayurvedic context the agent can select metabolic fire instead of the more common literal meaning of fire.'],
    ['Task grader', 'Reward signal', 'The environment evaluates the choice against the annotated answer and returns a reward. This single-step task ends after the choice.'],
  ],
};

export default function Architecture({ id }) {
  const steps = flows[id];
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const [, title, detail] = steps[active];
  return <section className="architecture" aria-label="System architecture">
    <h2>System architecture</h2>
    <ol className="flow">
      {steps.map(([name, action], index) =>
        <li key={name}>
          <button aria-pressed={active === index} aria-controls="explanation" onClick={() => setActive(index)}>
            <span className="label">0{index + 1} / {action}</span>
            <strong>{name}</strong>
          </button>
        </li>)}
    </ol>
    <div className="explanation">
      <div aria-live="polite" id="explanation">
        <motion.div key={active} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <h3>{title}</h3><p>{detail}</p>
        </motion.div>
      </div>
      <button onClick={() => setActive((active + 1) % steps.length)}>
        {active === steps.length - 1 ? 'Restart ↺' : 'Next step →'}
      </button>
    </div>
  </section>;
}
