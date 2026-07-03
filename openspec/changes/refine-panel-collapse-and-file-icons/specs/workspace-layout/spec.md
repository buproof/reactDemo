## MODIFIED Requirements

### Requirement: Side modules can collapse and expand
The workspace SHALL provide controls to collapse the left navigation module and the right resource manager module independently; collapsed modules SHALL be expandable back to their previous width. The collapse/expand controls SHALL be located at the left and right ends of the terminal module tab bar, not in separate side modules. When a side module is collapsed, its adjacent separator SHALL be disabled for dragging.

#### Scenario: Collapse navigation module
- **WHEN** the user clicks the collapse control (left end of terminal tab bar) for the navigation module
- **THEN** the navigation module smoothly collapses to zero width with no visible residual content, and the separator adjacent to it becomes non-draggable

#### Scenario: Expand navigation module
- **WHEN** the user clicks the expand control for the collapsed navigation module
- **THEN** the navigation module smoothly restores to its previous width, and the adjacent separator becomes draggable again

#### Scenario: Collapse resource manager module
- **WHEN** the user clicks the collapse control (right end of terminal tab bar) for the resource manager module
- **THEN** the resource manager module smoothly collapses to zero width with no visible residual content, and the separator adjacent to it becomes non-draggable

#### Scenario: Expand resource manager module
- **WHEN** the user clicks the expand control for the collapsed resource manager module
- **THEN** the resource manager module smoothly restores to its previous width, and the adjacent separator becomes draggable again

### Requirement: Module widths are resizable
The workspace SHALL allow the user to drag the vertical separator between adjacent modules to adjust their relative widths in real time. Separators SHALL be simple thin lines without bold styling, shadows, or decorative drag indicators. When an adjacent panel is collapsed, the separator SHALL NOT provide drag capability.

#### Scenario: Drag left separator
- **WHEN** the user drags the separator between the navigation and terminal modules
- **THEN** the widths of both modules update continuously during the drag

#### Scenario: Drag right separator
- **WHEN** the user drags the separator between the terminal and resource manager modules
- **THEN** the widths of both modules update continuously during the drag

#### Scenario: Separator disabled when panel collapsed
- **WHEN** a side panel is collapsed
- **THEN** the separator adjacent to the collapsed panel does not respond to drag interaction

## ADDED Requirements

### Requirement: Resource manager displays file type icons
The resource manager module SHALL display file-type-specific icons in the file tree, differentiated by file extension. Each file extension SHALL map to a distinct icon and color. File types without a specific mapping SHALL fall back to a generic file icon.

#### Scenario: TypeScript file icon
- **WHEN** the user views a `.ts` or `.tsx` file in the file tree
- **THEN** a FileCode icon in blue is displayed

#### Scenario: JSON file icon
- **WHEN** the user views a `.json` file in the file tree
- **THEN** a FileJson icon in yellow is displayed

#### Scenario: Unknown file type icon
- **WHEN** the user views a file with an unrecognized extension
- **THEN** a generic File icon in muted foreground color is displayed
