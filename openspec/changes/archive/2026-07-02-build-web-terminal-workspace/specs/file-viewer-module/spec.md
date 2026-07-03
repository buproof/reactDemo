## ADDED Requirements

### Requirement: File viewer appears to the left of the resource manager
When a file is opened, the workspace SHALL render a file viewer module immediately to the left of the resource manager module, occupying space between the terminal module and the resource manager module.

#### Scenario: Open file from resource manager
- **WHEN** the user opens a file from the resource manager
- **THEN** a file viewer module appears between the terminal module and the resource manager module

### Requirement: File viewer displays file content
The file viewer module SHALL display the content of the currently selected file.

#### Scenario: View file
- **WHEN** a file is selected in the resource manager
- **THEN** the file viewer shows the file content with appropriate presentation for the file type

### Requirement: File viewer is read-only by default
The file viewer module SHALL open files in read-only mode by default, preventing the user from modifying the content.

#### Scenario: Attempt to edit read-only file
- **WHEN** the user tries to type into the file viewer
- **THEN** the content is not modified

### Requirement: File viewer supports optional edit mode
The file viewer module SHALL provide a toggle to switch a file from read-only mode to edit mode, allowing modification while the file is open.

#### Scenario: Enable edit mode
- **WHEN** the user toggles the edit mode control
- **THEN** the file viewer becomes editable

### Requirement: File viewer closes when no file is selected
The file viewer module SHALL be hidden when no file is currently selected.

#### Scenario: Deselect file
- **WHEN** the user closes the file viewer or deselects the file
- **THEN** the file viewer is no longer visible and the layout returns to three primary modules
