# Design rules

- Identity colours: white, silver and blue. That is the main theme, dark and light; the others (silver, ocean, forest, amber, violet, ruby, graphite and two of high contrast) are in `src/theme/themes.json`. Red, amber and green are only for states, never as brand colour.
- A state is shown with text or shape as well as colour.
- Every visible text exists in the eight languages.
- By default the theme follows the system, including a request for more contrast. A test keeps the text, the accent and the state colours of every theme at 4.5 to 1 or more over the background and the panels (7 to 1 in the high contrast ones) and the borders at 3 to 1.
- Everything can be used with the keyboard and the focus is visible. Every field has a label, every panel is a region named by its title, and the shapes that accompany a state are hidden from screen readers, which hear its text.
- The chain view marks every stage with a symbol and a text (the symbols and the order of severity are in `src/chainView.config.json`) and the border style also changes with the state, so the state never depends on colour alone.
- `NodeCard` shows a node with its role, whether it is online and, when known, its state. The state of a node that is offline is shown as unknown.
- `AlarmList` shows the active alarms: those not acknowledged first, then by severity. It only shows them: acknowledging is for the program that uses it.
