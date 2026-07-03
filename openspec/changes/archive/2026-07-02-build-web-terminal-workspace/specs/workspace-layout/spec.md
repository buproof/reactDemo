## ADDED Requirements

### Requirement: Workspace renders three primary modules
The workspace SHALL render exactly three primary modules arranged horizontally: the navigation module on the left, the terminal session module in the center, and the resource manager module on the right.

#### Scenario: Initial page load
- **WHEN** the user opens the workspace page
- **THEN** the left, center, and right modules are visible in the correct order

### Requirement: Module widths are resizable
The workspace SHALL allow the user to drag the vertical separator between adjacent modules to adjust their relative widths in real time.

#### Scenario: Drag left separator
- **WHEN** the user drags the separator between the navigation and terminal modules
- **THEN** the widths of both modules update continuously during the drag

#### Scenario: Drag right separator
- **WHEN** the user drags the separator between the terminal and resource manager modules
- **THEN** the widths of both modules update continuously during the drag

### Requirement: Side modules can collapse and expand
The workspace SHALL provide controls to collapse the left navigation module and the right resource manager module independently; collapsed modules SHALL be expandable back to their previous width.

#### Scenario: Collapse navigation module
- **WHEN** the user clicks the collapse control for the navigation module
- **THEN** the navigation module collapses to its minimal width and the remaining modules fill the available space

#### Scenario: Expand navigation module
- **WHEN** the user clicks the expand control for the collapsed navigation module
- **THEN** the navigation module restores to a usable width

#### Scenario: Collapse resource manager module
- **WHEN** the user clicks the collapse control for the resource manager module
- **THEN** the resource manager module collapses to its minimal width and the remaining modules fill the available space

### Requirement: Layout content adapts to width
The workspace SHALL ensure each module's internal content reflows or scales to remain usable as the module width changes, without horizontal overflow or clipping essential controls.

#### Scenario: Narrow terminal module
- **WHEN** the terminal module is resized to its minimum allowed width
- **THEN** the terminal content remains visible and scrollable, and the tab bar remains interactive

### Requirement: Layout state persists across reloads
The workspace SHALL persist the widths and collapsed states of resizable modules so that they are restored after the page is reloaded.

#### Scenario: Reload page after resize
- **WHEN** the user resizes modules, collapses the right module, and reloads the page
- **THEN** the layout is restored to the resized widths with the right module collapsed
