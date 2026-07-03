## ADDED Requirements

### Requirement: Terminal module renders a tab bar for multiple sessions
The terminal session module SHALL render a horizontal tab bar at the top, where each tab represents an open session.

#### Scenario: Multiple sessions exist
- **WHEN** more than one session has been created
- **THEN** each session is represented by a tab in the tab bar

### Requirement: Tabs switch the active session
The terminal session module SHALL display the terminal instance of the session associated with the active tab and SHALL switch the active terminal when the user clicks a different tab.

#### Scenario: Click another tab
- **WHEN** the user clicks a tab other than the active tab
- **THEN** the corresponding session becomes active and its terminal is visible

### Requirement: New sessions are appended to the tab bar
The terminal session module SHALL add a new tab to the tab bar when a new session is created.

#### Scenario: Create session
- **WHEN** the user creates a new session from the navigation module
- **THEN** a new tab appears at the end of the tab bar and becomes active

### Requirement: Sessions can be closed
The terminal session module SHALL allow the user to close a session tab; closing the last session SHALL leave the terminal module in an empty state with a prompt to create a new session.

#### Scenario: Close session tab
- **WHEN** the user clicks the close button on a session tab
- **THEN** the session is removed from the tab bar and the next available session becomes active

#### Scenario: Close last session
- **WHEN** the user closes the only remaining session tab
- **THEN** the terminal module shows an empty state with a prompt to create a new session

### Requirement: Terminal content fits the module size
The terminal instance SHALL automatically resize to fit the available width and height of the terminal module when the module size changes.

#### Scenario: Resize module
- **WHEN** the terminal module width or height changes
- **THEN** the terminal display reflows to fit the new dimensions without clipping or scrollbars outside the module
