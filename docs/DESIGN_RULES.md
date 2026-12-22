# Design rules

- Identity colours: white, silver and blue (`src/tokens.css`). Red, amber and green are only for states, never as brand colour.
- A state is shown with text or shape as well as colour.
- Every visible text exists in the eight languages.
- Light and dark themes follow the system; a test keeps the contrast of the text and the accent over the background and the panels at 4.5 to 1 or more in both.
- The chain view marks every stage with a symbol and a text (the symbols and the order of severity are in `src/chainView.config.json`) and the border style also changes with the state, so the state never depends on colour alone.
- `NodeCard` shows a node with its role, whether it is online and, when known, its state. The state of a node that is offline is shown as unknown.
- `AlarmList` shows the active alarms: those not acknowledged first, then by severity. It only shows them: acknowledging is for the program that uses it.
