## MODIFIED Requirements

### Requirement: Side modules can collapse and expand
The workspace SHALL provide controls to collapse the left navigation module and the right resource manager module independently; collapsed modules SHALL be expandable back to their previous width. The collapse and expand transitions SHALL be smooth, the collapsed module SHALL leave no visible residue, and the collapse controls SHALL remain interactive regardless of the module's visible state.

#### Scenario: Collapse navigation module smoothly
- **WHEN** the user clicks the collapse control for the navigation module
- **THEN** the navigation module collapses to zero width with a smooth transition and no module content, border, or background remains visible

#### Scenario: Expand navigation module smoothly
- **WHEN** the user clicks the expand control for the collapsed navigation module
- **THEN** the navigation module restores to a usable width with a smooth transition

#### Scenario: Collapse resource manager module smoothly
- **WHEN** the user clicks the collapse control for the resource manager module
- **THEN** the resource manager module collapses to zero width with a smooth transition and no module content, border, or background remains visible

#### Scenario: Expand resource manager module smoothly
- **WHEN** the user clicks the expand control for the collapsed resource manager module
- **THEN** the resource manager module restores to a usable width with a smooth transition

#### Scenario: Collapse controls remain interactive when modules are collapsed
- **WHEN** the left or right module is fully collapsed
- **THEN** the corresponding collapse/expand control remains visible and clickable

## ADDED Requirements

### Requirement: Workspace layout collapse behavior is covered by unit tests
The workspace layout collapse and expand behavior SHALL be verified by automated unit tests, and all such tests MUST pass before the change is considered complete.

#### Scenario: Unit tests verify navigation module collapse
- **WHEN** the navigation module collapse control is clicked in a test environment
- **THEN** the workspace store reflects the collapsed state and the module content is no longer visible while the control remains visible

#### Scenario: Unit tests verify resource manager module collapse
- **WHEN** the resource manager module collapse control is clicked in a test environment
- **THEN** the workspace store reflects the collapsed state and the module content is no longer visible while the control remains visible

#### Scenario: Unit tests verify expand restores module content
- **WHEN** a collapsed module's expand control is clicked in a test environment
- **THEN** the workspace store reflects the expanded state and the module content becomes visible again
