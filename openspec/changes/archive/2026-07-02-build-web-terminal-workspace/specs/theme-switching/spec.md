## ADDED Requirements

### Requirement: Workspace supports light and dark themes
The workspace SHALL support at least two themes: a light theme and a dark theme.

#### Scenario: Toggle theme
- **WHEN** the user changes the theme via the theme settings control
- **THEN** the entire workspace UI updates to the selected theme, including backgrounds, text, and borders

### Requirement: Theme settings are accessible from the navigation footer
The navigation module footer SHALL expose a theme settings action that opens the theme selection interface.

#### Scenario: Open theme settings
- **WHEN** the user clicks the theme settings button in the navigation footer
- **THEN** a theme selection popover or dialog appears

### Requirement: Theme preference persists across reloads
The workspace SHALL persist the user's selected theme and restore it on subsequent page loads.

#### Scenario: Reload after theme change
- **WHEN** the user selects the dark theme and reloads the page
- **THEN** the workspace loads in dark theme

### Requirement: Theme integrates with terminal and file viewer
The theme change SHALL propagate to the terminal emulator and the file viewer so that their backgrounds, foregrounds, and selection colors match the workspace theme.

#### Scenario: Dark theme terminal
- **WHEN** the workspace is switched to dark theme
- **THEN** the terminal background and text colors use dark theme values

#### Scenario: Light theme file viewer
- **WHEN** the workspace is switched to light theme
- **THEN** the file viewer background and text colors use light theme values
